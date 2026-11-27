# Stav projektu – 27.11.2026
Tento záznam aktualizovať po každej dávke práce; skutočný strom repozitára má prednosť pred starým záznamom.

## Overený stav repozitára
- Verejný repozitár martinspaglik/dopravne-pravo-sr, hlavná vetva main.
- Existujú README.md, INDEX.md, SKILL.md, METODIKA.md, ZDROJE.md a šablóna komentára.
- V kapitoly/ existujú tri pracovné texty: 23-zastavenie-a-statie.md, 25-zakaz-zastavenia-a-statia.md a 23-ods-2-vyznacene-parkovacie-miesta.md. Nejde o schválené úplné komentáre.
- Znenie od 01.10.2026: v zakony/008-2009/2026-10-01/ existuje README.md, KONTROLA.md a dva paragrafy par-16.md, par-23.md. Protokol uvádza zdrojové porovnanie oboch; ďalšie odborné schválenie nebolo vykonané.
- Starší technický export mimo GitHubu: 160-stranový PDF zdroj, 187 rozpoznaných paragrafových nadpisov čl. I; 195 právnych textových súborov podľa predchádzajúceho pracovného záznamu. Export a importér nie sú v repozitári. Ak archív nie je dostupný, získať oficiálny PDF a reprodukovať import. Neoznačovať celý zákon za overený.
- Evidované rozdiely: Slov-Lex uvádzal koniec účinnosti 30.11.2026, kontrolný portál 31.12.2028; rozdiel aj pri § 22 ods. 4. Pozri KONTROLA.md. Staršie README nesprávne uvádza potvrdenie konca účinnosti oboma portálmi. Treba opraviť a znovu overiť zdroje.
- Register judikatúry je skutočne v judikatura/judikatura/INDEX.md. Sú tam aj ns-10szd-1-2014.md, ns-3asan-10-2017.md, ns-4szo-55-2016.md. V judikatura/plne-znenie/ existuje ns-10szd-1-2014.md. Existenciu súborov sme overili, nie všetky ich právne závery a anonymizáciu. Hlavný INDEX.md a niektoré kapitoly odkazujú na iné cesty; odkazované rozhodnutie 10Sžd/29/2014 sa v uvedenom adresári nenašlo. Nevyvodzovať z neho závery bez overenia.
- RAG vyhľadávač, automatické aktualizácie a úplný index nie sú implementované.

## Poradie ďalších krokov
1. Opraviť navigáciu, register judikatúry a nepresné tvrdenie v README časovej verzie; skontrolovať existujúce odkazy a zdrojové záznamy.
2. Znovu overiť verziu 01.10.2026, vysporiadať § 22 ods. 4, skontrolovať úplnosť a hranice exportu. Pokračovať kontrolou ďalších paragrafov v malých dávkach. Evidovať každý overený paragraf.
3. Dopracovať § 23 a § 25 podľa jednotnej šablóny, vrátane sporných otázok, výnimiek, dôkazov a relevantnej judikatúry; prednosť má dokončenie použiteľnej kapitoly, nie počet súborov.
4. Rešerš judikatúry z verejných súdnych zdrojov a oprávnene prístupnej knižnice Google Disku; deduplikácia, kontrola ECLI, citácií, právnej relevancie a anonymizácie.
5. Spracovať nasledujúcu a relevantné historické časové verzie, dôvodové správy a ďalšie ustanovenia; potom prepojiť zákon o priestupkoch a správny poriadok.
6. Vybudovať a otestovať hybridný RAG index s časovými filtrami a zdrojovými citáciami.

## Pravidlo odovzdania
Po každej dávke zapísať dátum, zmenené súbory, vykonanú kontrolu, neoverené časti a presný ďalší krok. Neukladať súkromné identifikátory, interné dokumenty ani prihlasovacie údaje.
