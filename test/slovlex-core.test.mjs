import test from "node:test";
import assert from "node:assert/strict";
import {
  buildLegacyUrl,
  buildStructuredUrl,
  manifestMateriallyEqual,
  mergeManifest,
  parseTotal,
  recordIdFromUrl,
  toIsoDate,
} from "../scripts/slovlex-core.mjs";

test("prevedie slovenský dátum do ISO", () => {
  assert.equal(toIsoDate("7. 5. 2014".replaceAll(" ", "")), "2014-05-07");
  assert.equal(toIsoDate("31.07.2018"), "2018-07-31");
});

test("vyčíta celkový počet z popisu stránkovania", () => {
  assert.equal(parseTotal("Rozhodnutia 1 - 100 z 1 676"), 1676);
  assert.equal(parseTotal("Judikáty 1 - 13 z 13"), 13);
});

test("vytvorí kanonické vyhľadávacie adresy", () => {
  const structured = new URL(buildStructuredUrl(2));
  assert.equal(structured.searchParams.get("odkazovanyPredpis"), "/SK/ZZ/2009/8");
  assert.equal(structured.searchParams.get("page"), "2");
  assert.equal(structured.searchParams.get("perPage"), "100");

  const legacy = new URL(buildLegacyUrl('"8/2009"', 1));
  assert.equal(legacy.searchParams.get("hladanyVyraz"), '"8/2009"');
});

test("vyčíta identifikátor z URL", () => {
  assert.equal(
    recordIdFromUrl("https://www.slov-lex.sk/sudne-rozhodnutia/judikaty/abc-123"),
    "abc-123",
  );
});

test("spojí rovnakú vec z oboch registrov a zachová prvé zistenie", () => {
  const scraped = [
    {
      caseNumber: "3Sžo/96/2015",
      decisionDate: "2015-06-09",
      court: "Najvyšší súd Slovenskej republiky",
      judge: "JUDr. Testovací",
      decisionType: "",
      title: "",
      fileNumber: "123",
      url: "https://www.slov-lex.sk/sudne-rozhodnutia/vseobecne-sudy-sr/b:c",
      sourceRefs: [{ kind: "vseobecne-sudy-sr", recordId: "b:c" }],
    },
    {
      caseNumber: "3 Sžo 96/2015",
      decisionDate: "2015-06-09",
      court: "",
      judge: "",
      decisionType: "Rozsudok",
      title: "Judikát",
      fileNumber: "",
      url: "https://www.slov-lex.sk/sudne-rozhodnutia/judikaty/a",
      sourceRefs: [{ kind: "judikaty", recordId: "a", query: '"8/2009"' }],
    },
  ];
  const manifest = mergeManifest(null, scraped, { structured: 1, legacy: 1 }, "2026-08-01");
  assert.equal(manifest.uniqueRecords, 1);
  assert.equal(manifest.records[0].sourceRefs.length, 2);
  assert.match(manifest.records[0].url, /vseobecne-sudy-sr/);

  const rerun = mergeManifest(manifest, scraped, { structured: 1, legacy: 1 }, "2026-08-08");
  assert.equal(rerun.records[0].firstSeen, "2026-08-01");
  assert.equal(rerun.records[0].lastChanged, "2026-08-01");
  assert.equal(manifestMateriallyEqual(manifest, rerun), true);
});
