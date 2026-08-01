#!/usr/bin/env node

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import {
  DEFAULT_LEGACY_QUERIES,
  buildLegacyUrl,
  buildStructuredUrl,
  manifestMateriallyEqual,
  mergeManifest,
  normalizeSpace,
  parseTotal,
  recordIdFromUrl,
  renderMarkdown,
  toIsoDate,
} from "./slovlex-core.mjs";

const DEFAULT_OUTPUT = "data/slovlex/rozhodnutia.json";
const DEFAULT_MARKDOWN = "judikatura/SLOVLEX-REGISTER.md";

function parseArgs(argv) {
  const options = {
    output: DEFAULT_OUTPUT,
    markdown: DEFAULT_MARKDOWN,
    perPage: 100,
    delayMs: 350,
    timeoutMs: 60_000,
    maxPages: Number.POSITIVE_INFINITY,
    dryRun: false,
    headed: false,
    snapshot: null,
    limitedRun: false,
  };
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--dry-run") options.dryRun = true;
    else if (value === "--headed") options.headed = true;
    else if (value === "--output") options.output = argv[++index];
    else if (value === "--markdown") options.markdown = argv[++index];
    else if (value === "--per-page") options.perPage = Number(argv[++index]);
    else if (value === "--delay-ms") options.delayMs = Number(argv[++index]);
    else if (value === "--timeout-ms") options.timeoutMs = Number(argv[++index]);
    else if (value === "--max-pages") {
      options.maxPages = Number(argv[++index]);
      options.limitedRun = true;
    }
    else if (value === "--snapshot") options.snapshot = argv[++index];
    else if (value === "--help") options.help = true;
    else throw new Error(`Neznámy parameter: ${value}`);
  }
  if (![5, 10, 20, 50, 100].includes(options.perPage)) {
    throw new Error("--per-page musí byť 5, 10, 20, 50 alebo 100");
  }
  if (options.limitedRun && !options.dryRun && !options.snapshot) {
    throw new Error("--max-pages je diagnostický parameter a možno ho použiť iba spolu s --dry-run");
  }
  return options;
}

function printHelp() {
  console.log(`Použitie: node scripts/slovlex-sync.mjs [voľby]

--output CESTA       JSON register (predvolené: ${DEFAULT_OUTPUT})
--markdown CESTA     Markdown register (predvolené: ${DEFAULT_MARKDOWN})
--per-page N         5, 10, 20, 50 alebo 100 (predvolené: 100)
--delay-ms N         oneskorenie medzi stránkami (predvolené: 350)
--timeout-ms N       časový limit načítania stránky (predvolené: 60000)
--max-pages N        diagnostické obmedzenie počtu strán každého zdroja
--snapshot CESTA     spracovanie už získaného JSON snapshotu bez prehliadača
--dry-run            nevykonať zápis súborov
--headed             zobraziť Chromium
`);
}

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function gotoWithRetry(page, url, timeoutMs, readySelector) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: timeoutMs });
      await page.locator(readySelector).first().waitFor({ state: "visible", timeout: timeoutMs });
      return;
    } catch (error) {
      lastError = error;
      if (attempt < 3) await sleep(1_000 * attempt);
    }
  }
  throw new Error(`Slov-Lex sa nepodarilo načítať po troch pokusoch: ${url}`, { cause: lastError });
}

async function extractStructuredPage(page) {
  const label = normalizeSpace(await page.locator(".pagination-label").first().textContent());
  const records = await page.locator(".sudne-rozhodnutie-list-row").evaluateAll((rows) => rows.map((row) => {
    const values = [...row.querySelectorAll(".sudne-rozhodnutie-row-container-values .bold")]
      .map((element) => (element.textContent ?? "").replace(/\s+/gu, " ").trim());
    const link = row.querySelector("a.nazov-link");
    const court = row.querySelector(".idsk-body-s .bold")?.textContent ?? "";
    return {
      fileNumber: values[0] ?? "",
      decisionDate: values[1] ?? "",
      judge: values[2] ?? "",
      caseNumber: link?.textContent ?? "",
      url: link?.href ?? "",
      court,
    };
  }));
  return { label, records };
}

async function extractLegacyPage(page, query) {
  const label = normalizeSpace(await page.locator(".pagination-label").first().textContent());
  const records = await page.locator(".judikat-list-row").evaluateAll((rows, currentQuery) => rows.map((row) => {
    const values = [...row.querySelectorAll(".judikat-row-container-values .bold")]
      .map((element) => (element.textContent ?? "").replace(/\s+/gu, " ").trim());
    const link = row.querySelector("a.nazov-link");
    return {
      caseNumber: values[0] ?? "",
      decisionDate: values[1] ?? "",
      decisionType: values[2] ?? "",
      title: link?.textContent ?? "",
      url: link?.href ?? "",
      query: currentQuery,
    };
  }), query);
  return { label, records };
}

function structuredRecord(record) {
  const url = new URL(record.url);
  return {
    caseNumber: normalizeSpace(record.caseNumber),
    decisionDate: toIsoDate(record.decisionDate),
    court: normalizeSpace(record.court),
    judge: normalizeSpace(record.judge),
    decisionType: "",
    title: "",
    fileNumber: normalizeSpace(record.fileNumber),
    url: url.href,
    sourceRefs: [{ kind: "vseobecne-sudy-sr", recordId: recordIdFromUrl(url) }],
  };
}

function legacyRecord(record) {
  const url = new URL(record.url);
  return {
    caseNumber: normalizeSpace(record.caseNumber),
    decisionDate: toIsoDate(record.decisionDate),
    court: "",
    judge: "",
    decisionType: normalizeSpace(record.decisionType),
    title: normalizeSpace(record.title),
    fileNumber: "",
    url: url.href,
    sourceRefs: [{ kind: "judikaty", recordId: recordIdFromUrl(url), query: record.query }],
  };
}

async function collectStructured(page, options) {
  const records = [];
  let total = 0;
  let pageCount = 1;
  for (let pageNumber = 1; pageNumber <= Math.min(pageCount, options.maxPages); pageNumber += 1) {
    const url = buildStructuredUrl(pageNumber, options.perPage);
    await gotoWithRetry(page, url, options.timeoutMs, ".pagination-label");
    const result = await extractStructuredPage(page);
    if (pageNumber === 1) {
      total = parseTotal(result.label);
      pageCount = Math.ceil(total / options.perPage);
    }
    records.push(...result.records.map(structuredRecord));
    console.log(`[všeobecné súdy] strana ${pageNumber}/${Math.min(pageCount, options.maxPages)}; spolu ${records.length}`);
    if (pageNumber < pageCount) await sleep(options.delayMs);
  }
  if (!options.limitedRun && records.length !== total) {
    throw new Error(`Neúplný výsledok Všeobecných súdov SR: získané ${records.length}, očakávané ${total}`);
  }
  return { records, total };
}

async function collectLegacy(page, options) {
  const records = [];
  const totals = {};
  for (const query of DEFAULT_LEGACY_QUERIES) {
    let total = 0;
    let pageCount = 1;
    for (let pageNumber = 1; pageNumber <= Math.min(pageCount, options.maxPages); pageNumber += 1) {
      const url = buildLegacyUrl(query, pageNumber, options.perPage);
      await gotoWithRetry(page, url, options.timeoutMs, ".pagination-label");
      const result = await extractLegacyPage(page, query);
      if (pageNumber === 1) {
        total = parseTotal(result.label);
        totals[query] = total;
        pageCount = Math.ceil(total / options.perPage);
      }
      records.push(...result.records.map(legacyRecord));
      console.log(`[judikáty ${query}] strana ${pageNumber}/${Math.min(pageCount, options.maxPages)}; spolu ${records.length}`);
      if (pageNumber < pageCount) await sleep(options.delayMs);
    }
    const queryCount = records.filter((record) => record.sourceRefs[0].query === query).length;
    if (!options.limitedRun && queryCount !== total) {
      throw new Error(`Neúplný výsledok Judikátov pre ${query}: získané ${queryCount}, očakávané ${total}`);
    }
  }
  return { records, totals };
}

async function collectFromBrowser(options) {
  const { chromium } = await import("playwright");
  const browser = await chromium.launch({ headless: !options.headed });
  try {
    const context = await browser.newContext({
      locale: "sk-SK",
      userAgent: "dopravne-pravo-sr/1.0 (verejná právna rešerš; https://github.com/martinspaglik/dopravne-pravo-sr)",
    });
    await context.route(/\.(?:png|jpe?g|gif|webp|woff2?)(?:\?.*)?$/iu, (route) => route.abort());
    const page = await context.newPage();
    const structured = await collectStructured(page, options);
    const legacy = await collectLegacy(page, options);
    return {
      records: [...structured.records, ...legacy.records],
      sourceTotals: {
        "vseobecne-sudy-sr": structured.total,
        ...Object.fromEntries(Object.entries(legacy.totals).map(([query, total]) => [`judikaty:${query}`, total])),
      },
    };
  } finally {
    await browser.close();
  }
}

async function readJson(filePath, fallback = null) {
  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

async function writeText(filePath, content) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content, "utf8");
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) return printHelp();
  const today = new Date().toISOString().slice(0, 10);
  const existing = await readJson(options.output, null);
  const snapshot = options.snapshot ? await readJson(options.snapshot) : await collectFromBrowser(options);
  const manifest = mergeManifest(existing, snapshot.records, snapshot.sourceTotals, today);
  const changed = !manifestMateriallyEqual(existing, manifest);

  console.log(`Jedinečné rozhodnutia: ${manifest.uniqueRecords}; vecná zmena: ${changed ? "áno" : "nie"}`);
  if (options.dryRun || !changed) return;
  // Kompaktný JSON zostáva pod limitom GitHub Contents API; čitateľný výpis je v Markdown registri.
  await writeText(options.output, `${JSON.stringify(manifest)}\n`);
  await writeText(options.markdown, renderMarkdown(manifest));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
