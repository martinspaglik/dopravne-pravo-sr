# Import judikatúry zo zdrojovej knižnice

Stav k 27.11.2026. Tento dokument stanovuje pracovný postup pre zaradenie existujúcich súdnych rozhodnutí do verejného repozitára.

## Postup
1. Prehľadať pôvodné PDF, Markdown a tematické priečinky vlastníka. Originály ponechať bez zmeny; ide o výber a kopírovanie, nie odstránenie zdrojov.
2. Rozlíšiť súdne rozhodnutia od vlastných analýz, stanovísk, metodík, interných dokumentov a komerčnej literatúry.
3. Identifikovať jurisdikciu, súd, spisovú značku, dátum, ECLI. Porovnať s registrom a vylúčiť duplicity podľa ECLI, subsidiárne súdu, značky a dátumu. PDF a Markdown toho istého rozsudku nie sú dve rozhodnutia.
4. Dohľadať oficiálne verejné rozhodnutie. Porovnať relevantné body s lokálnym podkladom, odlíšiť výrok, tvrdenia strán, skutkové zistenia, nosné dôvody a vlastný výklad.
5. Pred publikáciou odstrániť neverejné údaje a identifikátory osôb, skontrolovať anonymizáciu aj pri oficiálnom texte. Ak nemožno bezpečne zverejniť úplné znenie, publikovať iba anonymizovanú kartu s odkazom na oficiálny zdroj. Neukladať súkromné URL, cesty, identifikátory súborov ani originálne interné dokumenty do verejného GitHubu.
6. Uložiť jednu kartu na rozhodnutie podľa sablony/karta-judikatury.md a prepojiť ju s viacerými témami a ustanoveniami. Pri každom odkaze rozlíšiť priamy právny výklad, historicky aplikované ustanovenie a tematickú súvislosť. Nevkladať judikát do nesúvisiacej kapitoly.
7. Aktualizovať tematický register, register podľa ustanovení, STAV_PROJEKTU.md a CHANGELOG.md. Zachovať históriu. Neoverené rozhodnutia patria medzi kandidátov, nie do overeného korpusu.

## Základná kontrola importu
- Evidovať počet preskúmaných súborov, rozhodnutí, duplicít, zdrojovo overených kariet a nezaradených podkladov oddelene.
- Nezamieňať počet súborov s počtom unikátnych judikátov.
- Odborné schválenie vlastníkom je samostatný stav; kontrola zdroja ho nenahrádza.
- Tematická kategorizácia je viacnásobná, bez kopírovania toho istého rozsudku do každej kategórie.

## Ďalšia zdrojová zbierka

Vlastník nahráva ďalšiu tematicky usporiadanú zbierku súdnych rozhodnutí. Po potvrdení dokončenia nahrávania overiť prístup, inventarizovať súbory a podpriečinky, porovnať ich s existujúcim Markdown a PDF korpusom a registrom ECLI. Zachovať originály a kopírovať iba vhodné overené anonymizované materiály; súkromné cesty a identifikátory nezverejňovať.
