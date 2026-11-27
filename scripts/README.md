# Technické nástroje databázy

## Import zákona č. 8/2009 Z. z. – časová verzia 01.10.2026–30.11.2026

Nástroj [import_8_2009.py](import_8_2009.py) je prvá reprodukovateľná etapa technického spracovania, nie automatický právny komentátor.

Požiadavky: Python 3.8+ a Poppler (príkaz pdftotext dostupný v PATH). Zdrojový PDF súbor zo Zbierky zákonov musí mať SHA-256 0f4a28b91186af78331d27dbf578897b0ec2e5e8b85bda0019cb4b24984beb2e. Zdroj: [Slov-Lex](https://static.slov-lex.sk/static/SK/ZZ/2009/8/20261001.print.html).

Spustenie z koreňa repozitára, napr.:

```sh
python scripts/import_8_2009.py cesta/k/8_2009-ZoCP-ZZ_261001.pdf technicky-export-20261001
```

Výstupný priečinok nesmie existovať. Nevkladať ho do adresára overených paragrafov. Nástroj neprepisuje existujúce texty, nepoužíva externé AI služby, nezverejňuje dokumenty a nevyžaduje API kľúč. Nepoužívať na iné časové znenie bez samostatnej konfigurácie a kontroly.

## Test 27.11.2026

- Zhodný SHA-256 zdrojového PDF.
- 160 strán, 187 jedinečných rozpoznaných paragrafových nadpisov čl. I.
- 195 technických úsekov vrátane úvodu, článkov II–VII a prílohy.
- Úspešná kontrola opätovného spojenia všetkých úsekov na bajtovo identický extrahovaný text.
- SHA-256 extrahovaného textu: 1bd2e1c2c0f945ab09c2f4850ea6b66829cbc54820bdfdaf3106ef9b8dc06157.
- Opakované spustenie s existujúcim výstupom odmietnuté. Vstup s nesprávnym odtlačkom odmietnutý bez vytvorenia výstupu.
- SHA-256 testovaného skriptu: 9464b7ec6ffd6c5778f590fbcfb5711351f8232f74e21971674ecea3b739ce55.
- Git blob testovaného súboru: c75ea0c6af297e2846186ccbc6ea89195041d20e; zhodný s uloženým súborom na GitHube.

## Výstup a ďalšia kontrola

Výstup: úplná layout extrakcia, textové úseky, JSON manifest s poradím, rozsahmi znakov, stranami a SHA-256 každého úseku. Úseky zámerne zachovávajú hlavičky strán, poznámky a susedné medzititulky. Príslušnosť týchto prvkov k právnej norme sa musí ešte overiť. Rovnosť extrahovaného textu s jeho opätovným spojením nepreukazuje úplnosť grafických príloh ani zhodu samotnej extrakcie s právne záväzným vizuálnym znením PDF.

Nasledujúce etapy: čistenie a kontrola normatívnych jednotiek, porovnanie s HTML, priradenie poznámok, import ďalších časových verzií a technická inventarizácia judikatúry. Schválené a technicky pripravené vrstvy zostávajú oddelené. Nástroj sa spúšťa na požiadanie; plánované spúšťanie a RAG zatiaľ nie sú zavedené.
