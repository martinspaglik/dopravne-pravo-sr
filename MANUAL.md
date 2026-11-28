# Manuál tvorby a obnovy právnej databázy
Verzia 1.0 | 27.11.2026

## 1. Cieľ projektu
Vybudovať komplexnú odbornú znalostnú databázu slovenského dopravného, priestupkového a správneho práva, pripravenú na využívanie umelou inteligenciou. Prvou obsahovou oblasťou je vlastný odborný komentár k zákonu č. 8/2009 Z. z. o cestnej premávke s judikatúrou, metodikou dokazovania a praktickými príkladmi. Cieľovou skupinou sú najmä policajti a správne orgány rozhodujúce v dopravných a priestupkových veciach. Nad databázou má neskôr fungovať hybridné vyhľadávanie (presná zhoda, fulltext a významové RAG vyhľadávanie). Vzorom je odborná úroveň komentárovej literatúry, nie kopírovanie jej textu.

## 2. Dokumenty riadiace projekt
- [SKILL.md](SKILL.md): právne a zdrojové pravidlá pre AI.
- [METODIKA.md](METODIKA.md): kontrola a citovanie.
- [ZDROJE.md](ZDROJE.md): povolené zdroje.
- [Šablóna komentára](sablony/komentar-paragraf.md): jednotný obsah kapitol.
- [Šablóna karty judikatúry](sablony/karta-judikatury.md): jednotný záznam rozhodnutia.
- [PROMPT_OBNOVENIE.md](PROMPT_OBNOVENIE.md): prompt pre nový chat alebo inú AI.
- [STAV_PROJEKTU.md](STAV_PROJEKTU.md): aktuálny stav, nedostatky a ďalšie kroky.
- [INDEX.md](INDEX.md): navigácia v obsahu; funkčnosť odkazov sa musí kontrolovať.

## 3. Zdroje a hranice zverejnenia
Právne záväzný text overuj v Zbierke zákonov cez Slov-Lex (https://www.slov-lex.sk/). Zákony pre ľudí (https://www.zakonypreludi.sk/) sú kontrolný zdroj, nie náhrada právne záväzného znenia. Dôvodové správy čerpaj z oficiálnych legislatívnych materiálov NR SR alebo Slov-Lexu. Judikatúru vyhľadávaj prednostne na oficiálnych portáloch NSS SR, NS SR, MS SR, ÚS SR, prípadne HUDOC a InfoCuria. Pri českej judikatúre používaj oficiálne české súdne zdroje a označ ju ako nezáväzný komparatívny podklad; porovnaj právne úpravy.

Google Disk vlastníka, priečinok AI_PRAVNY_MOZOG, je zdrojová knižnica. Relevantné časti: 01_PRAVNE_PREDPISY, 03_SUDNE_ROZHODNUTIA/01_PDF_ORIGINALY a 02_MARKDOWN, ďalšie tematické zbierky a metodické podklady. Používaj len s oprávnením vlastníka. Do verejného GitHubu neprenášaj súkromné odkazy, interné služobné materiály, osobné údaje, neanonymizované rozhodnutia ani chránené komerčné komentáre. Verejnosť rozhodnutia over na oficiálnom zdroji, anonymizáciu skontroluj samostatne. Repozitár má zostať verejný, pokiaľ vlastník nerozhodne inak.

## 4. Architektúra a formát
- zakony/008-2009/YYYY-MM-DD/paragrafy/par-N.md: presný text paragrafu v konkrétnom časovom znení; zachovať aj písmenové označenie (napr. 139a). Oddelene uchovávať prílohy, poznámky pod čiarou, články a úplný zdrojový text podľa potreby. Pri nezmenenom ustanovení možno evidovať väzbu na identické znenie, nie stratiť históriu.
- kapitoly/: vlastný odborný výklad; samostatný súbor pre rozsiahlu spornú otázku. Komentár odkazuje na normu, nenahrádza ju.
- judikatura/: karty rozhodnutí a register; plne-znenie/ len pre vhodné, verejné a skontrolované texty. Existujúca vnorená štruktúra je evidovaná v stave projektu; nepresúvať súbory bez kontroly odkazov.
- sablony/: šablóny, scripts/ a tests/ (plánované): reprodukovateľný import, validácia, testovanie.
Všetky texty UTF-8, Markdown, stabilné identifikátory, relatívne interné odkazy, ISO dátumy. Metadáta: id, typ, predpis, ustanovenie, ucinnost_od, ucinnost_do (null = otvorený koniec iba ak potvrdený; neznámy koniec označiť osobitne), zdroj, kontrola_zdroja, stav. Pri rozhodnutí navyše súd, spisová značka, dátum, ECLI, jurisdikcia, lokátor citácie a aplikované časové znenie.

## 5. Postup spracovania zákona
1. Získať úplný oficiálny zdroj, zaznamenať časovú verziu, URL, dátum získania a SHA-256 zdrojového súboru.
2. Rozdeliť podľa právnej štruktúry (článok, paragraf, odsek, písmeno, bod), nie náhodne podľa dĺžky. Zachovať nadpisy, poznámky a prílohy. Technické zalomenia riadkov možno spojiť, skutočné odseky nie.
3. Porovnať s originálom a druhým portálom. Rozdiely evidovať s lokátorom a dátumom kontroly. Nepovažovať dva weby za zhodné, ak sa líšia. Rozhoduje právne záväzné znenie. Nejasnú extrakciu preveriť vizuálne.
4. Overiť úplnosť: počet a poradie ustanovení, zrušené ustanovenia, odkazy, prílohy, poznámky; overiť text aj dátumy. Automatická kontrola nenahrádza odbornú kontrolu.
5. Uložiť iba primerane označený výstup. Pri novele vytvoriť novú časovú verziu, zaznamenať zmeny, skontrolovať súvisiace komentáre a judikatúru.
6. Pri aplikácii určiť dátum skutku, rozhodnú právnu otázku, časovú pôsobnosť, prechodné ustanovenia a pri správnom trestaní podľa okolností priaznivejšiu neskoršiu úpravu.

## 6. Postup spracovania judikatúry
Vyhľadať podľa paragrafu, právnej otázky, skutku, synoným a spisovej značky; neobmedziť sa na podporujúce rozhodnutia. Porovnať nálezy s existujúcou knižnicou. Deduplikovať podľa ECLI alebo súdu, spisovej značky a dátumu. Overiť úplné oficiálne znenie, výsledok konania, relevantný právny záver, jeho kontext a prípadný neskorší prieskum. Rozlíšiť skutkové zistenia, tvrdenia strán, názor súdu, nosný dôvod a vlastnú interpretáciu. Každý citát musí mať bod alebo stranu a zdroj. Pri historickej či českej judikatúre posúdiť prenositeľnosť záveru. Neoverenú otázku označiť, nie domýšľať. Pridať kartu podľa šablóny a odkazy zo všetkých relevantných kapitol.

## 7. Tvorba komentára
Použiť šablónu komentar-paragraf.md. Rozobrať účel, legislatívnu históriu, jednotlivé odseky a výnimky, súvisiace predpisy, sporné výklady, judikatúru, dokazovanie, hypotetické príklady a kontrolné otázky. Právnu kvalifikáciu skúmať podľa znakov skutkovej podstaty, zavinenia, časovej účinnosti a relevantných procesných podmienok. Rozlišovať dôkaz od tvrdenia a právny záver od skutkového zistenia. Písať kultivovanou, presnou slovenčinou, zrozumiteľnou aj neprávnikovi. Kriticky posudzovať aj názor autora projektu. Nevyvodzovať kategorické závery z neúplných podkladov. Odborné schválenie vykonáva človek.

## 8. Indexovanie a kontrola RAG (plán)
Chunk má identifikátor, právnu citáciu, časovú verziu, typ, zdroj a stav overenia. Dlhý paragraf rozdeliť podľa odsekov a zachovať rodičovskú väzbu, výnimky a odkazy. Norma, komentár, judikát a príklad sa nesmú zameniť. Vyhľadávať kombináciou presných identifikátorov, fulltextu a významového vyhľadávania; filtrovať podľa rozhodnej účinnosti, jurisdikcie a stavu overenia. Testovať presné paragrafy, skutkový opis, rozpornú judikatúru, historické verzie, chýbajúci dátum, citácie a otázky bez dostatočného zdroja. RAG systém nie je zatiaľ implementovaný.

## 9. Stavová a publikačná kontrola
Stavy: kandidat (identifikovaný, neoverený), technicky_spracovany (extrakcia bez obsahovej kontroly), zdrojovo_overeny (konkrétny rozsah kontroly), odborne_schvaleny (schválenie vlastníkom/odborníkom). Stav komentára posudzovať nezávisle od stavu textu normy. Chýbajúci zdroj alebo kontrola znamená otvorenú úlohu. Pred každým commitom skontrolovať citácie, metadáta, existujúce cesty, duplicity a bezpečnosť zverejnenia. Nevydávať pracovný návrh za dokončenú právnu analýzu. Zachovať pôvodný obsah a históriu zmien; pred rozsiahlym refaktorom vytvoriť vetvu. Po zápise overiť readback, aktualizovať stav, indexy a changelog.

## 10. Obnova po strate konverzácie alebo súborov
Na GitHube zvoliť Code → Download ZIP pre aktuálnu snímku hlavnej vetvy; pre zálohu histórie použiť git clone (alebo git clone --mirror pre všetky referencie). Snímku uložiť na vlastný disk a oddelene na súkromné úložisko. Originály na Google Disku a pracovné exporty, ktoré ešte nie sú na GitHube, zálohovať samostatne. Nikdy neukladať prihlasovacie údaje ani tokeny do archívu.
V novom chate priložiť ZIP a PROMPT_OBNOVENIE.md alebo poskytnúť prístup k repozitáru. AI musí načítať riadiace dokumenty, skutočný strom a stav; overiť, čo reálne existuje, nepredpokladať dostupnosť starých príloh alebo nástrojov. Pokračovať od prvej nedokončenej úlohy, nepísať duplicitné kapitoly. Pri chýbajúcom prístupe vytvoriť návrhy mimo repozitára a jasne označiť, čo nebolo uložené. Bez overenia neoznamovať úspešný zápis.

## 11. Integrácia existujúcej judikatúry

Pri ďalšej práci používať [postup importu](judikatura/IMPORT_Z_KNIZNICE.md) a [tematický register](judikatura/TEMATICKY_REGISTER.md). Zdrojové dokumenty ponechať na pôvodnom úložisku; do verejného repozitára prenášať len vhodné, overené a anonymizované podklady. Jeden judikát má jednu kartu, na ktorú môžu odkazovať viaceré tematické kategórie a ustanovenia. Ak úplný text nie je bezpečné zverejniť, vytvoriť minimalizovanú kartu s oficiálnym verejným odkazom. Evidovať zdrojové overenie oddelene od odborného schválenia.

## 12. Rozšírená odborná hĺbka komentára

Od dávky § 13 a § 14 používať rozšírenú šablónu: výklad po odsekoch a významovo samostatných vetách; definície, jazykové, systematické a účelové argumenty; sporné situácie a alternatívne výklady; konkrétne dôkazné a sankčné otázky, príklady s odlišnými skutkovými predpokladmi. Pri judikatúre rozlíšiť slovenské rozhodnutia a zahraničné komparatívne zdroje. Odborná hĺbka má prednosť pred rýchlosťou a počtom kapitol; nevyplňovať chýbajúcu rešerš domnienkami. Pracovné vzory: [§ 13](kapitoly/13-jazda-pri-zastavkach.md) a [§ 14](kapitoly/14-obchadzanie.md).

## 13. Systematická komparácia českého práva

Pri spracovaní každého relevantného slovenského ustanovenia vyhľadať obsahovo zodpovedajúce ustanovenie zákona č. 361/2000 Sb., jeho časové znenie, dôvodové správy a relevantnú českú judikatúru. Český odborný komentár použiť ako podnet na vlastnú analýzu a dohľadanie pôvodných zdrojov; chránený text nezverejňovať. Samostatne porovnať podmienky, adresátov, výnimky a právne následky a odôvodniť prenositeľnosť. Výsledok označiť ako komparáciu, nie záväzné slovenské právo. Zdrojový register a metodika: [CZ-361-2000](komparacia/CZ-361-2000.md).

## 14. Rozšírený cieľ a publikačné využitie

Vlastník potvrdil rozšírenie projektu na komplexnú odbornú znalostnú databázu. Technické úlohy (členenie zákonov, inventarizácia, deduplikácia, metadáta, registre, kontrola zmien) postupne automatizovať; odborné texty tvoriť vo väčších tematických dávkach a overovať samostatne. Verejný repozitár nesmie obsahovať neverejné zdrojové podklady. Databázu navrhovať ako jednotný zdroj pre AI vyhľadávanie, odborné publikácie a metodické pomôcky. [Koncepcia knihy](publikacia/KONCEPCIA_KNIHY.md) je pracovný návrh budúceho vydania, nie schválený rukopis.

## 15. Technický import zákonného textu

Použiť [testovaný importér](scripts/import_8_2009.py) podľa [návodu a protokolu](scripts/README.md). Výstup sa považuje za technicky neoverený, nie za právne záväzný prepis. Vždy samostatný výstupný priečinok, kontrola konkrétneho PDF a časovej účinnosti. Nikdy automaticky neprepisovať kontrolované ustanovenia. Až následná kontrola normatívneho znenia, poznámok a príloh umožní zmenu stavu.

## 16. Povinný praktický výklad pre adresáta normy (28.11.2026)

Pri každom spracovanom paragrafe, každom odseku a podľa významu aj písmene alebo samostatnej vete vysvetli, čo ustanovenie konkrétne znamená pre svojho adresáta (vodiča, chodca, držiteľa, správny orgán alebo inú osobu). Pri pravidlách jazdy opíš bezpečný postup pred manévrom, počas neho a po ňom, moment vzniku povinnosti, situácie, keď má účastník vyčkať alebo zastaviť, a podmienky výnimiek. Pri ostatných normách vysvetli praktický výkon práva či povinnosti, nie umelo pravidlá jazdy. Odlišuj zákonný príkaz od vlastného bezpečnostného odporúčania. Pridaj konkrétne hypotetické príklady, hranice zodpovednosti a dôkazné otázky. Nestačí parafráza zákona ani všeobecné odporúčanie byť opatrný. Vzor: [§ 16 ods. 1, podkapitoly 3.4–3.6](kapitoly/16-rychlost-jazdy.md). Českú komentárovú literatúru využívaj pri výbere problémov a porovnaní; nové právne závery opieraj o overené slovenské normy, cudzie rozhodnutia len po kontrole originálu. Existujúce kapitoly priebežne doplň podľa rovnakého štandardu; normatívne prepisy nemeníš len kvôli rozšíreniu komentára. Bez zdrojového overenia nový právny záver nezaraďuj.
