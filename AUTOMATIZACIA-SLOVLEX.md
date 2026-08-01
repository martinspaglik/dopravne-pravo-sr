# Automatizácia rešerše Slov-Lex

## Čo automatizácia robí

Zberač vyhľadáva rozhodnutia súvisiace so zákonom č. 8/2009 Z. z. v dvoch verejných častiach Slov-Lexu:

1. **Všeobecné súdy SR** – štruktúrovaný filter `odkazovaný predpis = /SK/ZZ/2009/8`.
2. **Judikáty** – doplnkové presné fulltextové výrazy `"8/2009"` a `"č. 8/2009"`.

Výsledky sa spájajú podľa normalizovanej spisovej značky a dátumu rozhodnutia. Výstupom je strojovo čitateľný súbor `data/slovlex/rozhodnutia.json` a čitateľný register `judikatura/SLOVLEX-REGISTER.md`.

## Prečo sa používa prehliadač

Portál načítava výsledky dynamicky prostredníctvom svojej webovej aplikácie. Zberač preto používa Chromium cez Playwright, pričom nevkladá prihlasovacie údaje a pracuje iba s verejne dostupným obsahom.

## Režim kontroly

Naplánovaný beh nevkladá zmeny priamo do vetvy `main`. Ak nájde nové alebo zmenené záznamy, aktualizuje vetvu `automation/slovlex-sync` a otvorí alebo obnoví koncept pull requestu. Pred zlúčením treba skontrolovať najmä:

- či je rozhodnutie vecne relevantné, nielen formálne prepojené s predpisom,
- či nejde o duplicitu s odlišne zapísanou spisovou značkou,
- či metadata zodpovedajú detailu na Slov-Lexe,
- či prípadné následné spracovanie plného textu dodržiava pravidlá anonymizácie.

Plné texty rozhodnutí sa automaticky nesťahujú ani nepublikujú. Ich zaradenie zostáva samostatným kontrolovaným krokom.

## Úplnosť výsledku

Štruktúrovaný filter zachytí rozhodnutia, ktoré Slov-Lex vo svojich metadátach prepojil so zákonom č. 8/2009 Z. z. Doplnkové fulltextové výrazy znižujú riziko vynechania starších judikátov. Automatizácia však nemôže zaručiť úplnosť, ak zdrojový záznam nemá správne metadata alebo text nie je na portáli vyhľadateľný.

## Lokálne spustenie

Požiadavky: Node.js 22 a Chromium pre Playwright.

```bash
npm ci
npx playwright install chromium
npm test
npm run slovlex:sync
```

Diagnostický beh bez zápisu:

```bash
npm run slovlex:sync -- --dry-run --max-pages 1
```

## GitHub Actions

Workflow `.github/workflows/slovlex-sync.yml` sa spúšťa každý pondelok a možno ho spustiť aj ručne na karte **Actions**.

V repozitári treba v **Settings → Actions → General → Workflow permissions** povoliť:

- **Read and write permissions**,
- **Allow GitHub Actions to create and approve pull requests**.

Workflow nepoužíva osobný token ani prihlasovacie údaje do Slov-Lexu.
