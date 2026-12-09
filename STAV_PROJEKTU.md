# Stav projektu – 28.11.2026
Tento záznam aktualizovať po každej dávke práce; skutočný strom repozitára má prednosť pred starým záznamom.

## Overený stav repozitára
- Verejný repozitár martinspaglik/dopravne-pravo-sr, hlavná vetva main.
- Existujú README.md, INDEX.md, SKILL.md, METODIKA.md, ZDROJE.md a šablóna komentára.
- V priečinku `kapitoly/` je 13 pracovných textov. K § 16 je spracovaná samostatná [otázka hraničného merania](kapitoly/16-rychlost-metrologia-a-dokazovanie.md). Úplný komentár k § 16 zostáva otvorený.
- Znenie od 01.10.2026: v zakony/008-2009/2026-10-01/ existuje README.md, KONTROLA.md a 27 paragrafových súborov: § 1 až § 15 (vrátane § 4a a § 6a), § 16, § 22 až § 29 a § 53. Protokol uvádza rozsah zdrojového porovnania všetkých 27; ďalšie odborné schválenie nebolo vykonané.
- Starší technický export mimo GitHubu: 160-stranový PDF zdroj, 187 rozpoznaných paragrafových nadpisov čl. I; 195 právnych textových súborov podľa predchádzajúceho pracovného záznamu. Celý export v repozitári nie je. Importér a jeho návod už sú v `scripts/`. Ak archív nie je dostupný, získať oficiálny PDF a reprodukovať import. Neoznačovať celý zákon za overený.
- Evidované rozdiely: Slov-Lex uvádzal koniec účinnosti 30.11.2026, kontrolný portál 31.12.2028; rozdiely aj pri § 22 a § 25; vysvetlené čl. I bodmi 36–40 zákona č. 131/2026 Z. z. účinnými od 01.09.2026. Pozri KONTROLA.md. README časovej verzie opravené.
- Register judikatúry je skutočne v judikatura/judikatura/INDEX.md. Sú tam aj ns-10szd-1-2014.md, ns-3asan-10-2017.md, ns-4szo-55-2016.md. V judikatura/plne-znenie/ existuje ns-10szd-1-2014.md. Existenciu súborov sme overili, nie všetky ich právne závery a anonymizáciu. Odkazy v hlavnom indexe, vnorenom registri a kapitolách § 23 a § 25 boli opravené; rozhodnutie 10Sžd/29/2014 je evidované len ako kandidát bez overeného oficiálneho zdroja a karty. Ďalšie odkazy a všetky karty ešte skontrolovať.
- RAG vyhľadávač, automatické aktualizácie a úplný index nie sú implementované.

## Poradie ďalších krokov
1. Pokračovať kontrolou ďalších paragrafov, najmä § 17 až § 21 a § 52, § 54, § 55, § 55a a § 55b; overiť úplnosť a hranice exportu. Evidovať každý overený paragraf. Rozdiely § 3, § 22, § 25 a § 28 už vysvetlené; § 2 a § 4 majú neukončený úplný diff kontrolného portálu. Pri § 23 opravená evidencia zhody.
2. Overiť tri existujúce karty judikatúry a ich oficiálne zdroje, doplniť chýbajúcu kartu 10Sžd/29/2014 len po zdrojovej kontrole. Skontrolovať ostatné interné odkazy.
3. Dopracovať § 23, § 24 a § 25 podľa jednotnej šablóny, vrátane sporných otázok, výnimiek, dôkazov a relevantnej judikatúry; prednosť má dokončenie použiteľnej kapitoly, nie počet súborov.
4. Pokračovať overením rozhodnutia BA-7Sa/81/2022 a jeho prípadného prieskumu. Oficiálne znenia 5Stk/2/2024 a TN-26Sa/6/2022 sú už spracované. Ďalšie úlohy: rešerš judikatúry z verejných súdnych zdrojov a oprávnene prístupnej knižnice Google Disku; deduplikácia, kontrola ECLI, citácií, právnej relevancie a anonymizácie.
5. Spracovať nasledujúcu a relevantné historické časové verzie, dôvodové správy a ďalšie ustanovenia; potom prepojiť zákon o priestupkoch a správny poriadok.
6. Vybudovať a otestovať hybridný RAG index s časovými filtrami a zdrojovými citáciami.

## Pravidlo odovzdania
Po každej dávke zapísať dátum, zmenené súbory, vykonanú kontrolu, neoverené časti a presný ďalší krok. Neukladať súkromné identifikátory, interné dokumenty ani prihlasovacie údaje.

## Dávka 27.11.2026 – kontrola novely a navigácie
- Pridané tri kontrolované pracovné prepisy § 22, § 24 a § 25 (PDF extrakcia a Slov-Lex; pri § 25 aj vizuálna kontrola, pri § 24 aj zhoda s kontrolným portálom). Spolu päť z 187 paragrafových súborov technického exportu.
- Zmeny § 22 a § 25 podľa zákona č. 131/2026 Z. z. overené na Slov-Lexe; pri § 23 aktualizovaných šesť odkazov na definície v § 2. Historické odkazy v judikatúre zachované. V komentári § 25 opravené písm. u) na t) a spresnený výklad možnosti ohrozenia.
- Pridaný pracovný komentár § 24, všetky tri odseky; dôkazné otázky, hypotetický príklad, súvisiace ustanovenia. Judikatúra a legislatívne materiály zatiaľ neoverené.
- Opravené konkrétne nefunkčné odkazy a protokol kontroly. Žiadne neverejné dokumenty neboli zverejnené; viditeľnosť nezmenená. RAG a odborné schválenie otvorené.

## Ďalšia dávka 27.11.2026 – základné povinnosti, tunel a železničné priecestie
- Pridané kontrolované prepisy § 3, § 26, § 27, § 28 a § 29. Spolu 10 z 187 paragrafových súborov. Vizuálna kontrola PDF strán 4, 20–21; zdrojové porovnanie s oboma portálmi. Rozdiely § 3 ods. 2 písm. c) a § 28 písm. a) vysvetlené bodmi 11 a 41 novely 131/2026 Z. z. Pri § 3 zachovaná poznámka 5.
- Pridaný pracovný komentár § 27–29 s dokazovaním, časovým rozlíšením a hypotetickým príkladom. Priama judikatúra, dôvodové správy a sankčné prepojenia ešte neoverené.
- Založený register neoverených kandidátov k meraniu rýchlosti; oficiálne znenia dvoch identifikovaných rozhodnutí nezískané. Nevkladať do overeného RAG korpusu.
- Ďalší krok: § 2, § 4 a § 4a, kontrola existujúcich kariet judikatúry a vyhľadanie oficiálnych rozsudkov. Odborné schválenie a úplný RAG import otvorené.

## Ďalšia dávka 27.11.2026 – základné ustanovenia a priechody
- Pridané kontrolované pracovné prepisy § 1, § 2, § 4 a § 4a, spolu 14 z 187 paragrafových súborov. § 2 a § 4 zahŕňajú poznámky z PDF. Pri § 4a vizuálne overenie str. 7, čl. I bod 20 a čl. X novely 131/2026. Pri § 2 a § 4 úplný diff kontrolného portálu ešte neukončený.
- Pridaný pracovný komentár k § 4a: legislatívny kontext, všetkých päť odsekov, príklad a dôkazné otázky. Priama judikatúra a sankčné prepojenia neoverené.
- Opravená evidencia kontrolného portálu pri § 23 ods. 1; zákonný text nezmenený. Nové kandidáty na rešerš BA-7Sa/81/2022 a 10Sžd/29/2014 (rozporné dátumy sekundárnych zdrojov). Bez oficiálneho znenia nejde o overenú judikatúru.
- Ďalší krok: § 5 až § 9, § 53, overenie judikatúry z oficiálnych zdrojov a knižnice vlastníka. RAG a odborné schválenie zostávajú otvorené. Žiadne neverejné dokumenty nezverejnené.

## Dávka 27.11.2026 – povinnosti vodičov, držiteľov a chodcov
- Pridané kontrolované pracovné prepisy § 5, § 6, § 6a, § 7, § 8, § 9 a § 53; celkovo 21 zo 187. Rozsah porovnania v KONTROLA.md, ďalšie rozdiely kontrolného portálu uvedené pri súboroch.
- Pri § 6a odstránený z technického exportu blok poznámky 17a) patriaci § 6 ods. 7. Overené na PDF str. 9 a HTML Slov-Lex. Pri § 53 vizuálna kontrola str. 36.
- Pridaný pracovný komentár § 53 vo vzťahu k § 4a s rozborom odsekov, dôkaznými otázkami a príkladom; priama judikatúra neoverená.
- Rešerš 5Stk/2/2024: nájdená sekundárna publikácia s ECLI:SK:NSSSR:2025:3022200235.1 a dátumom 31.03.2025; oficiálne znenie zatiaľ nezískané. Identifikátor preveriť na oficiálnom portáli pred zaradením karty. Žiadne nové rozhodnutie nebolo vyhlásené za overené.
- Ďalší krok: § 10–15, súvisiace ustanovenia o chodcoch a cyklistoch, oficiálne znenia judikátov. Odborné schválenie, úplný diff, úplný import a RAG otvorené.

## Dávka 27.11.2026 – § 10
- Pridaný úplný pracovný prepis § 10 (12 odsekov), vizuálne porovnaný s PDF str. 11–12 a obsahovo s oboma HTML zdrojmi. Celkovo 22 zo 187 paragrafových súborov. Zachovaný pôvodný text ods. 4.
- Pridaný pracovný komentár všetkých odsekov § 10, s rozlíšením ods. 6 až 8 a 10, dôkaznými otázkami a príkladmi. Dôvodové správy, sankčné väzby, podrobná história a odborné schválenie otvorené.
- Štyri kandidátske identifikátory judikatúry v KANDIDATI.md; oficiálne znenia neoverené. Rešerš v knižnici vlastníka k § 10 v tejto dávke nevykonaná.
- Ďalší krok: § 11 a § 12; overiť kandidátov judikatúry. Žiadne neverejné materiály zverejnené.

## Dávka 27.11.2026 – integrácia existujúcej knižnice
- Inventarizovaných 137 Markdown súborov v oprávnene prístupnej zdrojovej knižnici; nejde o potvrdený počet jedinečných rozhodnutí. Tri názvy zodpovedajú existujúcim kartám (10Sžd/1/2014, 3Asan/10/2017, 4Sžo/55/2016); úplná deduplikácia nevykonaná.
- Pridaná karta NSS SR 3Stk/14/2022 (ECLI:SK:NSSSR:2024:8020200145.1), identifikácia, výrok a nosné body porovnané s oficiálnym PDF. Úplný zdrojový súbor nebol kopírovaný do verejného repozitára; zverejnená iba minimalizovaná karta. Celkovo štyri existujúce karty rôzneho stavu kontroly; historické znenia a odborné schválenie otvorené.
- Pridaný tematický register a metodika importu, prepojené s manuálom a indexom. Tematické členenie vychádza z agendy vlastníka; presná staršia adresárová štruktúra zo snímky sa v tejto dávke nepodarila lokalizovať. Pôvodné dokumenty nezmenené.
- Nasledujúca dávka: systematická deduplikácia 137 súborov, overovanie verejných zdrojov a anonymizácie, import vhodných kariet po témach súbežne so spracovaním § 11 a ďalších ustanovení. Automatický RAG index ešte nie je implementovaný.

## Dávka 27.11.2026 – § 11 a § 12
- Pridané kontrolované prepisy § 11 (3 odseky) a § 12 (6 odsekov), PDF str. 13 vizuálne, Slov-Lex a kontrolný portál. Celkovo 24 zo 187 paragrafových súborov technického exportu. Poznámka 8a) overená v HTML. Rozdiel § 12 ods. 6 vyplýva z čl. I bodu 29 novely č. 131/2026 Z. z.
- Pridaný vlastný pracovný komentár k obom ustanoveniam, dôkazné otázky, praktické príklady a väzby na § 2, § 10, § 19, § 23 a § 25. Dôvodová správa, úplná legislatívna história a sankčné väzby otvorené.
- Verejná rešerš neposkytla overené úplné priame rozhodnutie. Nezamieňať výsledok vyhľadávania za dôkaz neexistencie judikatúry; obsahová rešerš v knižnici vlastníka k týmto paragrafom otvorená.
- Vlastník nahráva ďalšiu tematickú zbierku; použiť ju po potvrdení dostupnosti, originály zachovať, verejný import len po kontrole. Presná súkromná cesta nie je publikovaná.
- Ďalší krok: § 13 a § 14, pokračovať v overovaní judikatúry. Odborné schválenie a RAG otvorené.

## Dávka 27.11.2026 – rozšírený komentár § 13 a § 14
- Pridané kontrolované prepisy oboch paragrafov (4 odseky), zhodné s PDF str. 13–14 a oboma HTML zdrojmi. Spolu 26 zo 187.
- Pridané dve podrobné samostatné kapitoly: výklad jednotlivých viet, pojmov, alternatívnych výkladov, väzby na § 137 a § 22 zákona o priestupkoch, príklady a dôkazné matice. Odborné schválenie, legislatívna história, vyhláška o značení a úplná sankčná rešerš otvorené.
- Pridaná komparatívna karta NSS ČR 1 As 196/2016-24, 24.05.2017, č. 3578/2017 Sb. NSS, body 15–18, overené v oficiálnom HTML a PDF texte. Vizuálny náhľad českého PDF nedostupný; ECLI a ďalší prieskum neoverené. Celkovo päť kariet rôzneho stavu kontroly. Priamy slovenský judikát k § 13 a § 14 v dávke nezistený.
- Nová zdrojová zbierka je prístupná; Markdown podpriečinok obsahoval 10 .md súborov a jeden systémový súbor. V dvoch tematických zbierkach vyhľadaný doslovný termín obchádzanie bez výsledku. Úplná obsahová rešerš a inventarizácia po dokončení nahrávania otvorené. Originály nezmenené.
- Rozšírená šablóna a manuál. Ďalší krok: § 15 a judikatúra k predchádzaniu, potom revízia § 16 podľa rozšírenej šablóny.

## Dávka 27.11.2026 – české komparatívne zdroje
- Pridaný register komparacia/CZ-361-2000.md a čiastkové porovnanie slovenského § 15 s českým § 17. Rozdiely najmä pri bočnom odstupe, signalizácii, križovatke a železničnom priecestí.
- Český kontrolný portál poskytol znenie od 01.01.2026, oficiálna e-Sbírka neposkytla čitateľný text v dostupnom rozhraní. Právne záväzná česká verzia ešte neporovnaná. Slovenský zdroj: HTML Slov-Lex 01.10.2026–30.11.2026. Úplný komentár § 15 zostáva nasledujúcou úlohou.
- Systematická komparácia doplnená do manuálu, šablóny a obnovovacieho promptu.

## Dávka 27.11.2026 – dostupnosť novej tematickej zbierky
- Potvrdená dostupnosť ďalšej knižnice: 21 tematických podpriečinkov a 114 súborov priamo v hlavnom priečinku. Čiastková inventarizácia prvej úrovne šiestich podpriečinkov: Markdown 11 súborov (10 .md a systémový súbor), alkohol 31, dopravné nehody 66 a 3 podpriečinky, značenie/parkovanie 30 a 1 podpriečinok, rýchlosť 9 a 1 podpriečinok, telefonovanie 5. Nejde o počet unikátnych rozhodnutí; celková rekurzívna inventarizácia a deduplikácia otvorené.
- Našli sa čitateľné kópie rozhodnutí 5Stk/2/2024 a TN-26Sa/6/2022; preskúmané identifikačné údaje, výroky a vybrané nosné body. NSS rozsudok porovnaný v podstatných častiach so sekundárnym zverejnením; oficiálny text sa nepodarilo získať. V prvostupňovej kópii rozporné číselné údaje vyžadujú kontrolu originálu. Aktualizovaný KANDIDATI.md. Pridané identifikátory kandidátov k predchádzaniu. Žiadny originál nekopírovaný na verejný GitHub.
- Ďalší krok: § 15 s judikatúrou k predchádzaniu a odbočovaniu; potom podrobný § 16 a overenie oboch rozsudkov na oficiálnych portáloch. Pôvodné dokumenty zostali nezmenené.

## Dávka 27.11.2026 – rozšírenie cieľa a koncepcia publikácie
- Vlastník potvrdil cieľ komplexnej odbornej znalostnej databázy slovenského dopravného, priestupkového a správneho práva pre AI. Pracovný plán počíta s automatizáciou technického importu a spracovaním väčších tematických celkov pri zachovaní odbornej kontroly.
- Pridaná koncepcia budúcej knihy publikacia/KONCEPCIA_KNIHY.md a pravidlá využiteľnosti zdrojov na publikáciu; aktualizovaný manuál a obnovovací prompt. Názov a osnova sú návrhom, licenčná a vydavateľská politika ešte nerozhodnutá.
- Stav obsahu sa touto dávkou nemení. Nasleduje návrh a implementácia technického importu, inventarizácia zdrojov a komentár § 15 až § 21. RAG, publikačný export a hotová kniha zatiaľ neexistujú.

## Dávka 27.11.2026 – reprodukovateľný technický import v2
- Implementovaný scripts/import_8_2009.py a dokumentácia scripts/README.md. Testovaný na pôvodnom 160-stranovom PDF s overeným SHA-256; 187 jedinečných paragrafových nadpisov, 195 úsekov, bezstratové opätovné spojenie textovej extrakcie. Ochrana pred nesprávnym vstupom a prepísaním výstupu otestovaná. Git blob zhodný s testovaným súborom.
- Vytvorený samostatný lokálny ZIP technického exportu v2, vrátane manifestu, úplnej extrakcie a skriptu. Samotných 195 úsekov zatiaľ nezverejnených na GitHube; možno ich reprodukovať skriptom. Obsah 26 kontrolovaných paragrafových súborov nezmenený. Úseky ešte nie sú čisté právne jednotky; poznámky, hlavičky, medzititulky a grafické časti vyžadujú kontrolu.
- Ďalší krok: automatizovaná inventarizácia a deduplikácia judikatúry; kontrola čistých normatívnych jednotiek a tematický komentár § 15 až § 21. Automatické plánované spúšťanie, RAG a publikačný export otvorené.

## Dávka 28.11.2026 – § 15 Predchádzanie
- Pridaný úplný kontrolovaný prepis § 15, všetkých päť odsekov, písmená a) až j), právne záväzné PDF str. 14–15 a HTML Slov-Lex. Priamy kontrolný portál HTTP 403; porovnané indexované znenie tej istej URL. SHA-256 v tejto dávke samostatne neprepočítaný. Spolu 27 zo 187 paragrafových súborov.
- Pridaný pracovný komentár všetkých odsekov a zákazov, šesť hypotetických príkladov, sankčné väzby podľa § 137 a § 22, dôkazná metodika. Overený čl. I bod 3 a čl. II novely 508/2021 Z. z. a porovnané vybrané historické ustanovenia z roku 2014. Spolu 12 pracovných kapitol.
- Pridaná minimalizovaná karta NS SR 4 Tdo 38/2016, 23.08.2016, oficiálny PDF text, najmä str. 1–6; vizuálny náhľad súdneho PDF nedostupný. ECLI a ďalší prieskum nezistené. Historické § 15 ods. 5 písm. d), g) a § 19 ods. 1 porovnané s oficiálnym HTML. Spolu šesť kariet rôzneho stavu kontroly.
- V zdrojovej knižnici vykonané vyhľadávanie termínu predchádzanie, identifikované ďalšie súvisiace rozhodnutia a legislatívny podklad; úplná obsahová rešerš ešte otvorená. Použitá česká komentárová literatúra na identifikáciu otázok; oficiálny aktuálny český zákon v dostupnom rozhraní nečitateľný, preto nové české právne závery nepridané. Žiadne súkromné dokumenty ani údaje neprenesené na GitHub.
- Aktualizované registre, protokol, index a changelog. Nasleduje revízia komentára § 16, preverenie ďalších rozhodnutí k § 15 a § 19 z knižnice vlastníka, dôvodová správa k novele 508/2021 Z. z. a kontrola § 17 až § 21. Odborné schválenie, úplný český komparatívny výklad a RAG index otvorené.

## Dávka 28.11.2026 – judikatúra k § 16
- Pridané dve karty: III. ÚS 264/08-15 (oficiálny PDF text ÚS SR, vizuálny náhľad nedostupný) a 10Sžd/3/2013 (indexovaný úplný text oficiálnej publikácie Slov-Lex, priame otvorenie nečitateľné). Rozsah a hranice overenia v kartách. Historické predpisy a odborné schválenie otvorené. Spolu osem kariet rôzneho stavu kontroly; počet 27 kontrolovaných paragrafov a 12 pracovných kapitol nezmenený.
- Ďalší krok: oficiálne znenia 5Stk/2/2024 a TN-26Sa/6/2022, porovnanie s predloženými kópiami, ďalšia rešerš Google Disku, komentár § 16. Nezaraďovať neoverené závery.

## 28. 11. 2026 – hraničné meranie rýchlosti

- [Komentár k § 16](kapitoly/16-rychlost-metrologia-a-dokazovanie.md), [kontrolný protokol](zakony/161-2019/KONTROLA-priloha-34.md) a dve karty v registri: [5Stk/2/2024](judikatura/judikatura/nsssr-5stk-2-2024.md), [TN-26Sa/6/2022](judikatura/judikatura/spsbb-tn-26sa-6-2022.md). Oba úplné rozsudky získané priamo z verejného registra MS SR. Overené výroky, identifikátory, rozhodujúce body, vzájomný prieskum aj rozporné označenia v textoch. Obe súvisiace pracovné kópie boli dohľadané v zdrojovej knižnici.
- Príloha č. 34 k vyhláške č. 161/2019 Z. z. bola porovnaná v rozhodnej verzii od 1. 8. 2019 do 31. 3. 2023 a vo verzii od 1. 4. 2023. Rozsah kontroly je v protokole. Aktualizované INDEX.md, CHANGELOG.md, judikatura/KANDIDATI.md a oba registre judikatúry.
- Skutočný strom po tejto dávke: 27 paragrafových súborov k zákonu č. 8/2009 Z. z., 13 pracovných komentárov (vrátane tematických) a 10 kariet judikatúry rôzneho stavu. V tejto dávke nebol odborne schválený žiadny záznam. Opravený starší stavový údaj o chýbajúcom importéri podľa skutočného stromu.
- Ďalší krok: vyhľadať BA-7Sa/81/2022 podľa ECLI v registri MS SR, porovnať skutkové okolnosti a hranice použitia 5Stk/2/2024, preveriť prípadný kasačný alebo ústavný prieskum. Otvorená je aj úplná kapitola § 16 vrátane českej komparácie.

## Dávka 28.11.2026 – metrologické predpisy k § 16
- Pridaná pracovná kapitola 16-metrologia-merania-rychlosti.md. Porovnanie § 11 ods. 4 zákona 157/2018 Z. z. v zneniach 2020 a 2025 a vybraných bodov prílohy č. 34 vyhlášky 161/2019 Z. z. v zneniach 2019 a 2023. Rozsah kontroly a limity v kapitole.
- Výslovne rozlíšená metrologická indikácia a zohľadnenie odchýlky pri dokazovaní kvalifikačného znaku. Opora v § 73 zákona o priestupkoch a § 32, § 34 správneho poriadku. Doplnenie po kontrole repozitára: tento pôvodný údaj je prekonaný; karty 5Stk/2/2024 a TN-26Sa/6/2022 už existujú s odkazmi na oficiálne PDF MS SR a protokolom kontroly (pozri predchádzajúcu dávku). Ďalej preveriť oficiálne rozhodnutia a dokončiť komentár § 16.

## Dávka 28.11.2026 – hlavný komentár § 16
- Pridaný 16-rychlost-jazdy.md: všetkých osem odsekov, zmena § 16 ods. 4 od 06.07.2022 podľa čl. V bodu 1 a čl. VII novely 455/2021 Z. z., sankčné pásma § 22 ods. 1 písm. h), ods. 2 písm. d), ods. 3 písm. b) a ods. 4, šesť hypotetických príkladov a dôkazná matica. Odkazy kontrolované v oficiálnom HTML Slov-Lex, normatívny text § 16 už skontrolovaný aj v PDF v skoršej dávke.
- Pri kontrole skutočných súborov zistené existujúce zdrojovo overené karty 5Stk/2/2024 a TN-26Sa/6/2022; neboli vytvárané duplicity. V tejto dávke boli prečítané karty a prepojené tri tematické kapitoly, originály rozsudkov neboli znovu sťahované. Opravený prekonaný stavový údaj. Počet kontrolovaných paragrafov 27, počet kariet podľa predchádzajúcej inventarizácie 10; pridaný jeden hlavný komentár oproti stavu pred touto dávkou.
- Česká literatúra k § 18 použitá na výber otázok, e-Sbírka (aj nová doména) neposkytla čitateľný text, preto bez nových konkrétnych českých právnych záverov. Otvorená je úplná história, česká komparácia, ďalšia judikatúra vrátane BA-7Sa/81/2022, vyhláška o značení a odborné schválenie. Ďalší normatívny krok § 17 – vzdialenosť medzi vozidlami.

## Dávka 28.11.2026 – praktický výklad § 16 ods. 1
- Rozšírené podkapitoly 3.4–3.6 v 16-rychlost-jazdy.md: priebežná voľba rýchlosti, schopnosti vodiča, vozidlo a náklad, rozhľad, jazda za tmy, predvídateľnosť a odstup, šesť samostatných hypotetických situácií a požiadavky na dokazovanie. Slovenský § 16 ods. 1 a § 17 ods. 1 opätovne overené v oficiálnom HTML časového znenia od 01.10.2026; odborná inšpirácia z českého komentára k § 18 ods. 1 (2022). Bez nových neoverených českých judikatúrnych záverov. Počet kapitol a kariet nezmenený; odborné schválenie otvorené.

## Dávka 28.11.2026 – rozšírenie existujúcich praktických komentárov

- Nový štandard zapísaný do MANUAL.md, sablony/komentar-paragraf.md a PROMPT_OBNOVENIE.md: konkrétny postup adresáta pri každom odseku a podľa významu aj písmene, zákonné podmienky a výnimky, hranice zodpovednosti, hypotetické situácie a dokazovanie.
- Doplnených 12 starších komentárov: § 4a, § 10, § 11–12, § 13, § 14, § 15, § 23, samostatná kapitola § 23 ods. 2, § 24, § 25, § 27–29 a § 53. Doplnený aj praktický výklad § 16 ods. 2–8, nadväzuje na skoršie rozšírenie ods. 1. Celkom 13 upravených existujúcich kapitol; bez pridania nových normatívnych súborov alebo kariet judikatúry.
- Podklady: predtým zdrojovo kontrolované paragrafové súbory, oficiálny Slov-Lex (časová verzia 01.10.2026–30.11.2026), relevantné pasáže českého komentára z roku 2022. Nové praktické úvahy sú vlastným pracovným výkladom; nové neoverené české rozhodnutia neboli pridané. Odborné schválenie a úplná komparatívna kontrola ostávajú otvorené.
- Ďalší krok: § 17. Všetky tri odseky zhodné v oficiálnom HTML Slov-Lexu a indexovanom znení kontrolného portálu. Priame získanie právne záväzného PDF v tejto dávke zlyhalo (404 pri odkaze z HTML, nedostupná priama PDF URL); § 17 preto zatiaľ nevložený ako kontrolovaný prepis. Získať PDF z oficiálneho zdroja alebo overenej zdrojovej kópie, doplniť § 17 a odborný výklad vrátane § 35 ods. 5, odstupu, brzdenia a reťazových nehôd. Prehľadať judikatúru na verejných portáloch a v knižnici Google Disku.

## Dávka 28.11.2026 – § 17
- Pridaný kontrolovaný prepis § 17, všetky tri odseky, a pracovný odborný komentár vrátane praktického výkladu, § 35 ods. 5, šiestich príkladov a reťazových nehôd. Zdrojová PDF kópia Zbierky zákonov z knižnice vlastníka (str. 15–16) textovo zhodná s oficiálnym HTML a historickým PDF od 01.12.2024. Priamy aktuálny PDF odkaz a vizuálna kontrola nedostupné; nový SHA neoverený. O jeden kontrolovaný paragraf a jeden pracovný komentár viac oproti poslednému stavu.
- Čiastková verejná rešerš a vyhľadávanie Google Disku; česká literatúra § 19 a § 18 ods. 2 ako inšpirácia. Bez nových kariet neoverenej judikatúry. Ďalej preveriť oficiálne rozsudky, sankčné väzby a úplnú českú komparáciu, pokračovať § 18.

## Dávka 28.11.2026 – rozšírený § 4a
- Rozšírený existujúci komentár 4a-prechod-pre-chodcov.md o podrobný výklad piatich odsekov, rozpoznanie prípravy chodca na vstup, deväť hypotetických situácií, dôkaznú metodiku a hranice § 137 ods. 2 písm. t). Overený pôvodný parlamentný návrh a pozmeňujúci návrh bod 5 (vypustenie slova „zjavne“), oficiálne HTML § 4a, § 53 a § 137. Český komentár z roku 2022 ako inšpirácia; výslovne odlíšené české a slovenské pravidlá pri električke a zámere chodca. Bez nových kariet; odborné schválenie, úplný sankčný rozbor a ďalšia judikatúra otvorené. Normatívny prepis nezmenený.

## Dávka 05.12.2026 – začiatok systematického odborného komentára od § 1

- Vlastník určil nové poradie: postupne od § 1, s podrobným vlastným právnym výkladom a systematickým využitím českého odborného komentára. Existujúce kapitoly zachovať a pri ich poradí revidovať; § 18 v tejto dávke nepridaný.
- Skutočný strom pred dávkou: 28 paragrafových súborov verzie 01.10.2026, 16 pracovných kapitol, 10 kariet judikatúry. Staršie počty v historických dávkach ponechané ako historické údaje. Po dávke: 28 normatívnych súborov, 17 pracovných kapitol, 10 kariet; žiadne nové odborné schválenie.
- Pridaná [kapitola § 1](kapitoly/01-predmet-upravy.md): výklad šiestich významových častí, vecná pôsobnosť, súkromné areály a účelové cesty, zásada zákonnosti, dôkazná metodika a päť hypotetických situácií. Použitá skutočne prečítaná česká odborná literatúra (2022, komentár k § 1, časti I–II). Český kontrolný portál pre 2026 čitateľný, e-Sbírka nečitateľná; bez nových neoverených českých judikátov. Slovenský § 1 opätovne porovnaný s oficiálnym HTML 01.10.2026; normatívny prepis nezmenený. Dôvodové správy a úplná judikatúrna rešerš otvorené.
- Slov-Lex eviduje verziu 01.12.–31.12.2026; indexovaný § 1 z oficiálneho PDF zhodný, priamy PDF prístup neúspešný. Nové časové znenie nevytvorené ani označené za úplne overené.
- Nasledujúca prioritná úloha: § 2 ods. 1, pojem cestná premávka, kategórie pozemných komunikácií, účelové cesty a hranice pôsobnosti, vrátane dohľadania úplných oficiálnych rozhodnutí zo zdrojovej knižnice. Následne § 2 ods. 2 po jednotlivých definíciách, § 3 a § 4. Priebežne kontrolovať decembrovú verziu. Predchádzajúce otvorené úlohy ostávajú evidované; RAG zatiaľ neimplementovaný.

## Dávka 05.12.2026 – § 2 ods. 1 a osobitne pojem vodič

- Pridané [§ 2 ods. 1](kapitoly/02-ods-1-cestna-premavka-a-pozemne-komunikacie.md) a [§ 2 ods. 2 písm. x)](kapitoly/02-ods-2-x-vodic-a-vedenie-vozidla.md), druhá kapitola spracovaná prednostne pre doplňujúcu otázku vlastníka. Po dávke 28 normatívnych súborov, 19 pracovných kapitol, 11 kariet judikatúry. Pridaný [nález III. ÚS 455/2023-35](judikatura/judikatura/us-iii-us-455-2023.md), oficiálny PDF a vizuálna kontrola relevantných strán.
- Zistená podstatná zmena definície vodiča od 01.12.2026 (248/2026 Z. z., čl. I bod 1) a súvisiacich § 3 až 5. Úplná decembrová konsolidácia neoverená. Októbrové normatívne prepisy zachované.
- Doplňujúce tematické podnety: § 3 a § 4 – ohľaduplnosť, rozptyľovanie, postavenie cyklistu; § 9 a § 11 – jazda v protismere a električkový pás; § 16 – individuálne schopnosti a primeraná rýchlosť; § 17 a § 35 – odstup, zaradenie vozidla a reakcia. Spracovať vlastným výkladom z verejných právnych zdrojov. Neoverené interné či komerčné texty a konkrétne skutky nepublikovať. Technické tvrdenia o brzdných dráhach preveriť pred použitím; dvoj- a trojsekundové odporúčanie odlíšiť od zákonných podmienok.
- Ďalšie systematické poradie: § 2 ods. 2 písm. a) a ďalšie definície postupne; pri písm. x) nadviazať na už vytvorenú kapitolu. Odborné schválenie otvorené.

## Dávka 05.12.2026 – § 2 ods. 2 písm. a) až c)

- Tri samostatné kapitoly: [autobus](kapitoly/02-ods-2-a-autobus.md), [bicykel](kapitoly/02-ods-2-b-bicykel.md), [dať prednosť v jazde](kapitoly/02-ods-2-c-dat-prednost-v-jazde.md). Kontrola októbrového HTML a súvisiacich zdrojov. Novela 131/2026, čl. I bod 1 a čl. X: bicykel od 01.09.2026, prednosť prečíslovaná z b) na c). Česká literatúra 2022, PDF str. 68–69 a 72–73; vlastný výklad, bez prepisu komerčnej publikácie.
- Založená [karta NS ČR 5 Tdo 1173/2004](judikatura/judikatura/cz-ns-5tdo-1173-2004.md) z oficiálneho zbierkového textu. Hranice historickej a komparatívnej použiteľnosti. Priama slovenská judikatúra zostáva otvorená. Aktualizované registre a index.
- Technické nejasnosti: vzťah spaľovacej vetvy definície k technickým predpisom, osobitné režimy pomoci elektrobicykla, úplný decembrový normatívny text. Odborné schválenie a úplná legislatívna história otvorené.
- Po dávke 28 normatívnych súborov, 22 pracovných kapitol, 12 kariet rôzneho stupňa overenia. Ďalšie poradie: § 2 ods. 2 písm. d) držiteľ vozidla, e) električkový koľajový pás, f) hranica križovatky.

## Dávka 05.12.2026 – § 2 ods. 2 písm. d) až f)

- Tri samostatné kapitoly: [držiteľ](kapitoly/02-ods-2-d-drzitel-vozidla.md), [električkový koľajový pás](kapitoly/02-ods-2-e-elektrickovy-kolajovy-pas.md), [hranica križovatky](kapitoly/02-ods-2-f-hranica-krizovatky.md). Znovu overené definície v októbrovom oficiálnom HTML. Český komentár 2022, PDF str. 56–57, 79–80, 82; vlastná argumentácia bez prepisu publikácie.
- Porovnanie § 139d v auguste a októbri 2026, zásadná zmena odporu založeného iba na označení vodiča; prechodné otázky a úplné decembrové znenie otvorené. Overené § 139b–139e a časové prechodné pravidlá § 30 a § 30a vyhlášky 30/2020 pre značky do 31.03.2029. Priama vizuálna kontrola príloh vyhlášky v tejto dávke nevykonaná.
- Pridaná [karta ÚS ČR Pl. ÚS 15/16](judikatura/judikatura/cz-us-pl-us-15-16.md) z oficiálneho HTML NALUS. Slovenské rozhodnutie BA-1S/201/2022 len kandidátom. Nepreberať ústavnoprávny záver českého nálezu na nový slovenský model bez samostatného preskúmania.
- Po dávke 28 normatívnych súborov, 25 pracovných kapitol, 13 kariet rôzneho stupňa overenia. Ďalej § 2 ods. 2 písm. g) chodec, h) chodník, i) jazdná súprava. Normatívne prepisy nezmenené. Odborné schválenie otvorené.

## Dávka 05.12.2026 – § 2 ods. 2 písm. g) až i)

- Pridané [chodec](kapitoly/02-ods-2-g-chodec.md), [chodník](kapitoly/02-ods-2-h-chodnik.md), [jazdná súprava](kapitoly/02-ods-2-i-jazdna-suprava.md). Právny základ októbrová verzia a dostupné oficiálne HTML, česká literatúra 2022, PDF str. 68–69 a textový lokátor str. 87. Samostatné pracovné interpretačné závery, modelové prípady a dôkazné otázky.
- Doplnená [karta NSS ČR 2 As 248/2015-38](judikatura/judikatura/cz-nss-2as-248-2015.md) z oficiálneho textu. Vizuálna kontrola strán 4–5 zlyhala, preto nie je plne zdrojovo overená. Samostatná kontrola právomocí pri odťahu otvorená.
- Úplné rozhodné znenie 106/2018 a technických predpisov sa nepodarilo načítať; technické limity a úplná metodika súprav zostávajú otvorené. Decembrová konsolidácia opäť nedostupná priamym otvorením. Normatívne prepisy nezmenené.
- Predpokladaný stav po dávke: 28 normatívnych súborov, 28 pracovných kapitol, 14 kariet rôzneho stupňa overenia. Ďalej § 2 ods. 2 písm. j) krajnica, k) križovatka, l) križovatka s riadenou premávkou. Odborné schválenie otvorené.

## Dávka 05.12.2026 – § 2 ods. 2 písm. j) až l)

- Pridané [krajnica](kapitoly/02-ods-2-j-krajnica.md), [križovatka](kapitoly/02-ods-2-k-krizovatka.md), [križovatka s riadenou premávkou](kapitoly/02-ods-2-l-krizovatka-s-riadenou-premavkou.md). Vlastný pracovný výklad, hypotetické situácie, kvalifikačné a dôkazné otázky. Porovnanie októbrového a decembrového oficiálneho HTML a vizuálne oboch právne záväzných PDF (str. 2), zhodné definície j)–l). Decembrová úplná konsolidácia nie je overená; normatívne súbory nezmenené. Relevantné súvisiace ustanovenia v októbrovom HTML, § 22 zákona o priestupkoch od 01.09.2026; § 19 vyhlášky 30/2020. Kontrola augusta a novely 131/2026, čl. I body 1 a 3. Nový SHA-256 PDF neprepočítaný.
- Český komentár 2022 (PDF str. 76–81) ako odborná inšpirácia, bez prepisu publikácie alebo licenčných údajov. Oficiálna e-Sbírka nečitateľná. NSS ČR 3 As 24/2005-73 identifikovaný v oficiálnom PDF, str. 5 vizuálne; historické české normy a ďalší prieskum neoverené, preto iba pracovný kandidát. Ďalšia rešerš slovenskej judikatúry, dôvodové správy a úplná kontrola oprávnení a technických predpisov otvorené.
- Skutočný strom pred dávkou: 28 normatívnych súborov, 28 pracovných kapitol, 14 kariet. Po dávke: 28 normatívnych súborov, 31 pracovných kapitol, 14 kariet. Odborné schválenie nevykonané. Nasleduje § 2 ods. 2 písm. m) malé elektrické vozidlo (vrátane bodov 1–3), n) motorové vozidlo, o) nemotorové vozidlo; overiť súvisiace technické predpisy a časové znenia.

## Dávka 05.12.2026 – § 2 ods. 2 písm. m) až o)

- Pridané [malé elektrické vozidlo](kapitoly/02-ods-2-m-male-elektricke-vozidlo.md), [motorové vozidlo](kapitoly/02-ods-2-n-motorove-vozidlo.md), [nemotorové vozidlo](kapitoly/02-ods-2-o-nemotorove-vozidlo.md). Vlastný odborný výklad, 21 hypotetických situácií, dôkazné otázky, alkoholová výnimka, skupiny oprávnení, štítky a povolenia automatizovaného doručovania.
- Vizuálne porovnané str. 2–3 právne záväzných PDF z októbra a decembra 2026 a príslušné oficiálne HTML; definície m)–o) zhodné. Čl. I body 4–8 novely 131/2026; § 4, § 55–57, § 73–75 a § 22 ods. 1 zákona o priestupkoch v rozhodných HTML. Načítaná rozhodná októbrová verzia 106/2018, § 4 ods. 8 a § 52; vyhláška 134/2018 (01.01.2025–31.12.2026), § 32 a § 35. Rozlíšená odlišná terminológia technických predpisov a zákona 8/2009, bez záväzných záverov o hraničných vozidlách bez technických dôkazov. Úplný technický rozbor, normy a decembrové súvisiace ustanovenia otvorené. Nový SHA-256 PDF neprepočítaný.
- Český komentár 2022, PDF str. 67–69 a textový lokátor § 60a, použitý ako podnet; e-Sbírka nečitateľná. Čiastková verejná rešerš NS SR a NSS SR bez priamo overeného judikátu k novej kategórii; knižnica vlastníka v tejto dávke neprehľadaná. Žiadne nové karty ani komerčné texty nezverejnené. Dôvodové správy, úplná sankčná a trestnoprávna rešerš otvorené.
- Po dávke 28 normatívnych súborov, 34 pracovných kapitol, 14 kariet. Odborné schválenie nevykonané. Nasledujú § 2 ods. 2 písm. p) neobmedzenie, q) neohrozenie, r) orgán Policajného zboru; pri p) a q) rozlíšiť aj prednosť v jazde a dokazovanie konkrétnej ujmy, nebezpečenstva či prekážania.

## Dávka 05.12.2026 – § 2 ods. 2 písm. p) až r)

- Pridané [neobmedzenie](kapitoly/02-ods-2-p-neobmedzenie.md), [neohrozenie](kapitoly/02-ods-2-q-neohrozenie.md), [orgán Policajného zboru](kapitoly/02-ods-2-r-organ-policajneho-zboru.md): 23 hypotetických situácií, dve vzorové skutkové vety, dôkazné otázky, odlíšenie prednosti a konkrétneho nebezpečenstva, príslušnosť a oprávnenie konať.
- Vizuálne porovnaná str. 3 oboch právne záväzných PDF z októbra a decembra 2026; definície p)–r) a poznámka 4 zhodné. Historické označenia n)–p) potvrdené augustovým oficiálnym HTML. Súvisiace pravidlá § 10–15, § 19, § 22–23, § 55 a § 137 z októbrového HTML; § 22, § 52 a § 55 zákona o priestupkoch, § 4 ods. 2–4 zákona o PZ od 01.07.2026 a vybrané ustanovenia správneho poriadku. Úplná decembrová konsolidácia a vizuálna kontrola PDF zákona o PZ otvorené.
- Český komentár 2022, PDF str. 70–71, použitý pri p) a q) ako podnet; oficiálna e-Sbírka bez čitateľného textu. NSS ČR 5 As 38/2003-38 a NS ČR 3 Tdo 1046/2009 identifikované v oficiálnych zbierkach, úplná zdrojová a historická kontrola neuzavretá; len kandidáti. Slovenská judikatúrna rešerš a Google Disk v tejto dávke nedokončené, dôvodové správy otvorené.
- Pri spätnej kontrole § 137 doplnená osobitná väzba písm. o) bod 7 pre kolobežky a samovyvažovacie vozidlá s motorom umožňujúcim vyššiu rýchlosť než 25 km/h do dvoch predchádzajúcich kapitol m) a n). Bez automatického zaradenia do AM.
- Po dávke 28 normatívnych súborov, 37 pracovných kapitol, 14 kariet. Bez nových normatívnych prepisov, kariet a odborného schválenia. Ďalšie poradie podľa existujúceho § 2: písm. s) pobyt, t) prekážka cestnej premávky, u) rýchlosť chôdze. Pri pobyte odlíšiť aj obvyklé bydlisko pri vodičských oprávneniach; pri prekážke a rýchlosti chôdze overiť konkrétne skutkové podstaty a výnimky.

## Dávka 05.12.2026 – § 2 ods. 2 písm. s) až u)

- Pridané [pobyt](kapitoly/02-ods-2-s-pobyt.md), [prekážka cestnej premávky](kapitoly/02-ods-2-t-prekazka-cestnej-premavky.md), [rýchlosť chôdze](kapitoly/02-ods-2-u-rychlost-chodze.md): 23 hypotetických situácií, dva pracovné vzory skutkových viet a matematické ilustrácie dokazovania rýchlosti. Oddelené § 77 ods. 1 písm. b), c) a ods. 2, § 104 ods. 4–5, odstraňovanie podľa § 43 a osobitné pravidlá pre chodník, cyklistov a malé elektrické vozidlá.
- Vizuálne skontrolovaná str. 3 októbrového a decembrového právne záväzného PDF; definície s)–u) zhodné. Augustové HTML potvrdzuje predchádzajúce označenia q)–s). Novela 315/2025, čl. I body 1–4 a čl. II, relevantné októbrové HTML § 24, 43, 52, 55–55b, 77, 104; § 22 zákona o priestupkoch od 01.09.2026. Úplný decembrový normatívny korpus a nový SHA-256 nekontrolované.
- Český komentár prečítaný v relevantných úsekoch § 2 písm. ee), hh), § 45, § 60a a § 82 ods. 1 písm. d); textové lokátory. Porovnané dostupné české kontrolné HTML 2026 (§ 2, § 45, § 60a), nie úplná kontrola e-Sbírky. Existujúca karta 2 As 248/2015-38 prepojená bez zvýšenia stavu overenia. Dva české kandidáty z komentára evidované bez kontroly originálu. Smernice 2006/126/ES a 2025/2205 identifikované, úplná prechodná kontrola otvorená. Bez prehľadania Google Disku a úplnej slovenskej judikatúrnej rešerše.
- Osobitne označené otvorené otázky: výklad § 43 ods. 5, pobytové a zahraničné doklady, použiteľnosť metrologických metód na nízke rýchlosti, úplná sankčná analýza, dôvodové správy. Odborné schválenie nevykonané. Normatívne prepisy nezmenené.
- Po dávke 28 normatívnych súborov, 40 pracovných kapitol, 14 kariet. Ďalšie poradie: § 2 ods. 2 písm. v) státie, w) účastník cestnej premávky, x) vodič (existujúcu kapitolu zrevidovať, nie vytvárať duplicitu; porovnať zmenu od 01.12.2026). Pri státí prepojiť § 2 písm. ab), ac) a § 23–25.

## Dávka 05.12.2026 – § 2 ods. 2 písm. v) až x)

- Pridané [státie](kapitoly/02-ods-2-v-statie.md), [účastník cestnej premávky](kapitoly/02-ods-2-w-ucastnik-cestnej-premavky.md); zrevidovaná existujúca [kapitola vodič](kapitoly/02-ods-2-x-vodic-a-vedenie-vozidla.md), bez duplicity. 25 nových hypotetických situácií (10 + 9 + 6), vzor skutkovej vety, dôkazné matice a rozlíšenie aktívnej prepravovanej osoby podľa § 5 ods. 8.
- Vizuálne porovnaná str. 3 oboch právne záväzných PDF z októbra a decembra 2026; v), w), ab), ac) zhodné, x) zmenené. Vizuálne overená novela 248/2026, str. 1–2, 6, 9; porovnané relevantné pasáže HTML 8/2009, § 3–5 a vybrané § 7, 8, 23, 25, 45, 47, 58, 66, 137. § 22 zákona o priestupkoch od 01.09.2026. Samostatné konsolidované HTML 106/2018 od 01.12.2026 nedostupné; k § 49a a § 148 ods. 10 použité právne záväzné PDF novely. Úplná decembrová konsolidácia a nový SHA-256 nekontrolované.
- Český komentár k § 2 písm. a), d), e), n)–p) použitý ako podnet; kontrolné české HTML, nie úplná e-Sbírka. NSS ČR 2 As 159/2016-36, 15.06.2017, oficiálne PDF str. 12–13 vizuálne skontrolované, historické právo a ďalší prieskum otvorené; iba kandidát. Ďalšie dva české judikáty k vedeniu evidované iba podľa literatúry. Priama slovenská judikatúrna rešerš a Google Disk neprehľadané v tejto dávke. Bez nových kariet.
- Po dávke 28 normatívnych súborov, 42 pracovných kapitol, 14 kariet. Odborné schválenie nevykonané. Nasledujú § 2 ods. 2 písm. y) vozidlo, z) vozidlo s právom prednostnej jazdy, aa) vozovka. Nadviazať na m)–o), pri z) overiť § 40 a súvisiace ustanovenia a pri aa) rozlíšiť vozovku, krajnicu a chodník.

## Dávka 09.12.2026 – § 40 ods. 9 a § 137 ods. 2 písm. m) (priorita vlastníka)

- Pridaný [pracovný komentár](kapitoly/40-ods-9-vozidla-s-pravom-prednostnej-jazdy.md), 12 modelových situácií, dôkazná matica, vzor skutkovej vety. Rozlíšená povinnosť umožniť prejazd, zákaz zaradenia do skupiny, nevytvorenie a zneužitie uličky, kraj­ná núdza, vzájomná zodpovednosť a priestupok verzus objektívna zodpovednosť držiteľa. Správne písmeno m), nie q).
- Právny stav 01.12.–31.12.2026; obe normy zhodné s 01.10.–30.11.2026. Vizuálna kontrola str. 29 a 124 oboch právne záväzných PDF, vybrané súvisiace ustanovenia v oficiálnom HTML, § 22 zákona o priestupkoch od 01.09.2026 a čl. I bod 167 novely 393/2019. Český komentár k § 41 ods. 7 (PDF str. 518, právny stav 01.08.2022), kontrolný český portál od 01.01.2026; e-Sbírka bez čitateľného textu. Bez zverejnenia komerčnej publikácie.
- Bez nových úplných normatívnych prepisov, kariet judikatúry alebo odborného schválenia. Obmedzená rešerš oficiálnych súdnych domén bez overeného priameho judikátu; Google Disk, dôvodové správy, úplná história a úplná česká oficiálna kontrola otvorené. Samostatné úplné prepisy § 40 a § 137 v októbrovej vetve neboli dostupné. Nový SHA-256 neprepočítaný. Skutočný celkový počet súborov neprepočítaný, preto sa predchádzajúci evidovaný počet iba dopĺňa o jednu novú pracovnú kapitolu.
- Ďalší krok: § 2 ods. 2 písm. y), z), aa) podľa predchádzajúceho poradia, pričom pri z) nadviazať na nový komentár. Osobitne dokončiť normatívne prepisy § 40 a § 137, historickú a judikatúrnu kontrolu a preskúmať hraničné prípady použitia výstražných znamení, zákazu zaraďovania a nevytvorenia uličky.

## Revízia 09.12.2026 – § 40 ods. 9, judikatúra a právna presnosť

- Revidovaný [komentár](kapitoly/40-ods-9-vozidla-s-pravom-prednostnej-jazdy.md): spresnený § 40 ods. 8, rozpoznateľnosť a skoršie možnosti reakcie, podmienky krajnej núdze, súbežná jazda, § 64 a odlíšenie škodovej udalosti od dopravnej nehody pri § 22 ods. 1 písm. g). Opravený významový preklep v modelovej situácii č. 4.
- Doplnené dva komparatívne rozsudky z úplných oficiálnych českých HTML: 54 A 21/2024-38 (body 18–21), 8 As 49/2026-26 (body 24–35), vrátane výsledkov, ECLI a rozdielov v slovenskom práve. Samostatná kontrola historického českého zákona z roku 2024 nedokončená (e-Sbírka a kontrolný portál nedostupné); bez nových úplne overených judikatúrnych kariet.
- Identifikované slovenské kandidáty KE-3Sa/11/2017 a 9Co/95/2023 v sekundárnych zdrojoch; oficiálny originál a ďalší prieskum nedostupný. Doplnené do registra kandidátov, nie medzi overené karty. Nadväzujúce české 41 A 9/2023-30 a 3 As 77/2024-28 ostávajú kandidátmi. Google Disk v tejto dávke neprehľadaný.
- Ďalší krok: dohľadať slovenské oficiálne originály (najmä KE-3Sa/11/2017), overiť prípadný kasačný prieskum a rozhodné historické znenia; následne samostatné karty a odborné schválenie. Počet kapitol a normatívnych prepisov touto revíziou nezmenený.

## Doplnenie zo zdrojovej knižnice 09.12.2026 – § 40

- Cielené vyhľadávanie v prístupnej knižnici Google Disk podľa prednostnej jazdy, záchranárskej uličky a súvisiacich výrazov. Identifikovaný NSS SR 4Asan/10/2020, preskúmaný text PDF a Markdown, bez získania oficiálneho verejného originálu; evidované spolu s nadväzujúcim KS a tematickými kandidátmi. Nešlo o vyčerpávajúce prečítanie všetkých súborov knižnice.
- Pôvodná dôvodová správa k § 40 až 42 a dôvodová správa k novele 393/2019, body 14, 20, porovnané s oficiálnymi dokumentmi NR SR (DocID 276185, 469505). Doplnená časť 2.1 [komentára](kapitoly/40-ods-9-vozidla-s-pravom-prednostnej-jazdy.md). Potvrdené odlíšenie samotného nevytvorenia uličky a neumožnenia prejazdu či zneužitia uličky; dôvodová správa nie je normatívny text.
- Ďalší krok: oficiálny originál 4Asan/10/2020 a historické znenie, potom karta a prepojenie; odborné schválenie otvorené. Bez zmeny počtu kapitol, normatívnych prepisov a overených kariet. Súkromné dokumenty a odkazy nezverejnené.

## Tretia odborná revízia 09.12.2026 – § 40 ods. 9 a česká komparácia

- [Komentár](kapitoly/40-ods-9-vozidla-s-pravom-prednostnej-jazdy.md) revidovaný: presnejšie vymedzenie adresátov vrátane § 53 ods. 1 a § 54 ods. 1, používanie a evidencia zvláštnych výstražných znamení, § 40 ods. 10 a 12, preventívne vytváranie záchranárskej uličky pri vzniku kongescie, rozsah § 6a písm. j) a § 22 ods. 4. Opätovne kontrolované vybrané ustanovenia v oficiálnom slovenskom HTML.
- Rozšírená česká časť o porovnávaciu tabuľku § 41 a slovenských ustanovení, odborný názor Daniela Novopackého a samostatné hodnotenie prenositeľnosti. Overené autorstvo podľa tiráže a lokátory PDF 5 a 517–521. Čítané vybrané časti súkromnej publikácie, bez jej reprodukcie; použité stručné odborné podnety a vlastný výklad. Český kontrolný text od 01.01.2026, historická e-Sbírka neoverená.
- Opätovne dostupný verejný úplný PDF text 4Asan/10/2020 na Otvorených súdoch; textový súlad v rozhodujúcich bodoch s predtým preskúmanou kópiou z knižnice. Oficiálny súdny originál a vizuálny náhľad nezískané. Dôvodové správy NR SR pri tejto kontrole neboli dostupné; predchádzajúca evidencia zachovaná. Bez nových overených judikatúrnych kariet či úplných normatívnych prepisov; odborné schválenie otvorené.
