import { createHash } from "node:crypto";

export const BASE_URL = "https://www.slov-lex.sk";
export const STRUCTURED_LAW_PATH = "/SK/ZZ/2009/8";
export const DEFAULT_LEGACY_QUERIES = ["\"8/2009\"", "\"č. 8/2009\""];

export function normalizeSpace(value) {
  return String(value ?? "").replace(/\s+/gu, " ").trim();
}

export function toIsoDate(value) {
  const text = normalizeSpace(value);
  const match = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(text);
  if (!match) return text;
  const [, day, month, year] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

export function parseTotal(label) {
  const match = /\bz\s+([\d\s]+)\s*$/u.exec(normalizeSpace(label));
  if (!match) throw new Error(`Nemožno zistiť celkový počet z textu: ${label}`);
  return Number(match[1].replace(/\s/gu, ""));
}

export function recordIdFromUrl(value) {
  const url = new URL(value, BASE_URL);
  return decodeURIComponent(url.pathname.split("/").filter(Boolean).at(-1) ?? "");
}

export function buildStructuredUrl(pageNumber, perPage = 100) {
  const url = new URL("/sudne-rozhodnutia/vseobecne-sudy-sr", BASE_URL);
  url.searchParams.set("odkazovanyPredpis", STRUCTURED_LAW_PATH);
  url.searchParams.set("perPage", String(perPage));
  url.searchParams.set("page", String(pageNumber));
  return url.href;
}

export function buildLegacyUrl(query, pageNumber, perPage = 100) {
  const url = new URL("/sudne-rozhodnutia/judikaty", BASE_URL);
  url.searchParams.set("hladanyVyraz", query);
  url.searchParams.set("perPage", String(perPage));
  url.searchParams.set("page", String(pageNumber));
  return url.href;
}

function normalizedCaseKey(value) {
  return normalizeSpace(value).toLocaleLowerCase("sk-SK").replace(/[^\p{L}\p{N}]+/gu, "");
}

function identityKey(record) {
  const caseKey = normalizedCaseKey(record.caseNumber);
  if (caseKey && record.decisionDate) return `${caseKey}|${record.decisionDate}`;
  const firstRef = record.sourceRefs?.[0];
  return `${firstRef?.kind ?? "unknown"}|${firstRef?.recordId ?? record.url}`;
}

function stableId(record) {
  return createHash("sha256").update(identityKey(record)).digest("hex").slice(0, 20);
}

function sourceRefKey(sourceRef) {
  return [sourceRef.kind, sourceRef.recordId, sourceRef.query ?? ""].join("|");
}

function mergeSourceRefs(left = [], right = []) {
  const refs = new Map();
  for (const ref of [...left, ...right]) refs.set(sourceRefKey(ref), ref);
  return [...refs.values()].sort((a, b) => sourceRefKey(a).localeCompare(sourceRefKey(b), "sk"));
}

function prefer(left, right) {
  return normalizeSpace(right) || normalizeSpace(left);
}

function combineRecords(left, right) {
  const structured = [...(left.sourceRefs ?? []), ...(right.sourceRefs ?? [])]
    .some((ref) => ref.kind === "vseobecne-sudy-sr");
  const preferredUrl = structured
    ? [right, left].find((record) => record.sourceRefs?.some((ref) => ref.kind === "vseobecne-sudy-sr"))?.url
    : prefer(left.url, right.url);

  return {
    ...left,
    ...right,
    caseNumber: prefer(left.caseNumber, right.caseNumber),
    decisionDate: prefer(left.decisionDate, right.decisionDate),
    court: prefer(left.court, right.court),
    judge: prefer(left.judge, right.judge),
    decisionType: prefer(left.decisionType, right.decisionType),
    title: prefer(left.title, right.title),
    fileNumber: prefer(left.fileNumber, right.fileNumber),
    url: preferredUrl,
    sourceRefs: mergeSourceRefs(left.sourceRefs, right.sourceRefs),
  };
}

function materialRecord(record) {
  const { firstSeen, lastChanged, ...material } = record;
  return material;
}

function recordsEqual(left, right) {
  return JSON.stringify(materialRecord(left)) === JSON.stringify(materialRecord(right));
}

export function mergeManifest(existing, scrapedRecords, sourceTotals, today) {
  const grouped = new Map();
  for (const rawRecord of scrapedRecords) {
    const record = { ...rawRecord, id: stableId(rawRecord) };
    const previous = grouped.get(record.id);
    grouped.set(record.id, previous ? combineRecords(previous, record) : record);
  }

  const existingById = new Map((existing?.records ?? []).map((record) => [record.id, record]));
  const records = [...grouped.values()].map((record) => {
    const previous = existingById.get(record.id);
    if (!previous) return { ...record, firstSeen: today, lastChanged: today };
    const merged = combineRecords(previous, record);
    return {
      ...merged,
      firstSeen: previous.firstSeen ?? today,
      lastChanged: recordsEqual(previous, merged) ? previous.lastChanged ?? previous.firstSeen ?? today : today,
    };
  });

  records.sort((a, b) =>
    String(b.decisionDate).localeCompare(String(a.decisionDate), "sk")
      || String(a.caseNumber).localeCompare(String(b.caseNumber), "sk", { numeric: true })
      || a.id.localeCompare(b.id));

  return {
    schemaVersion: 1,
    law: "zákon č. 8/2009 Z. z. o cestnej premávke",
    coverage: {
      structuredFilter: STRUCTURED_LAW_PATH,
      legacyQueries: DEFAULT_LEGACY_QUERIES,
      note: "Výsledok zahŕňa záznamy, ktoré Slov-Lex priradil k predpisu, a doplnkové presné fulltextové vyhľadávania. Nejde o záruku, že zdrojové metadáta Slov-Lexu sú úplné.",
    },
    generatedAt: today,
    sourceTotals,
    uniqueRecords: records.length,
    records,
  };
}

export function manifestMateriallyEqual(left, right) {
  if (!left) return false;
  const withoutRunDate = (manifest) => {
    const { generatedAt, ...material } = manifest;
    return material;
  };
  return JSON.stringify(withoutRunDate(left)) === JSON.stringify(withoutRunDate(right));
}

function escapeTable(value) {
  return normalizeSpace(value).replace(/\|/gu, "\\|");
}

function sourceLabel(record) {
  const kinds = new Set(record.sourceRefs.map((ref) => ref.kind));
  return [kinds.has("vseobecne-sudy-sr") ? "VŠ" : null, kinds.has("judikaty") ? "JUD" : null]
    .filter(Boolean).join(" + ");
}

export function renderMarkdown(manifest) {
  const totals = Object.entries(manifest.sourceTotals)
    .map(([source, total]) => `- **${source}:** ${total}`)
    .join("\n");
  const rows = manifest.records.map((record) =>
    `| ${escapeTable(record.decisionDate)} | ${escapeTable(record.court || "—")} | [${escapeTable(record.caseNumber || record.title || record.id)}](${record.url}) | ${escapeTable(record.judge || record.decisionType || "—")} | ${sourceLabel(record)} |`)
    .join("\n");

  return `# Automatický register rozhodnutí Slov-Lex\n\n` +
    `Register zachytáva rozhodnutia súvisiace so zákonom č. 8/2009 Z. z. podľa metadát a vyhľadávania portálu Slov-Lex. Je to vstupný rešeršný súbor, nie právne posúdenie relevancie jednotlivých rozhodnutí.\n\n` +
    `- **Posledná vecná zmena registra:** ${manifest.generatedAt}\n` +
    `- **Počet jedinečných záznamov:** ${manifest.uniqueRecords}\n` +
    `${totals}\n\n` +
    `## Rozsah a obmedzenia\n\n` +
    `Hlavný zdroj je štruktúrovaný filter „odkazovaný predpis“ pre /SK/ZZ/2009/8. Doplnkovo sa prehľadáva starší register Judikáty presnými výrazmi \`"8/2009"\` a \`"č. 8/2009"\`. Duplicity sa spájajú podľa spisovej značky a dátumu rozhodnutia. Úplnosť závisí od správnosti indexácie a metadát na Slov-Lexe.\n\n` +
    `Skratky: **VŠ** – Všeobecné súdy SR; **JUD** – starší register Judikáty.\n\n` +
    `## Rozhodnutia\n\n` +
    `| Dátum | Súd | Spisová značka / názov | Sudca alebo forma | Zdroj |\n` +
    `|---|---|---|---|---|\n` +
    `${rows}\n`;
}
