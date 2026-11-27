---
name: slovak-traffic-law
description: Overiteľná rešerš slovenského dopravného a priestupkového práva.
---

# Pravidlá právnej rešerše pre AI

Tento súbor dopĺňa METODIKA.md a ZDROJE.md. Nejde o právny predpis, judikatúru ani o samostatný funkčný RAG systém.

## Právne predpisy

- Urči dátum skutku a rozhodnú právnu otázku. Ak dátum chýba, nepredstieraj výber historického znenia.
- Primárne over právne záväzné znenie v Zbierke zákonov cez Slov-Lex. Zákony pre ľudí používaj ako kontrolný zdroj.
- Pri priestupku preskúmaj aj neskoršiu priaznivejšiu úpravu, ak je relevantná; procesné normy posudzuj podľa ich časovej pôsobnosti a prechodných ustanovení.
- Zachovaj úplné znenia, definície, výnimky, odkazy a prílohy. Zákonný text striktne oddeľ od komentára.
- Prvá evidovaná verzia: 01.10.2026 – 30.11.2026. Overená existencia časovej verzie 27.11.2026, nie úplná textová zhoda.
  - https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2009/8/?ucinnost=01.10.2026
  - https://www.zakonypreludi.sk/zz/2009-8/znenie-20261001

## Judikatúra

- Vyhľadávaj podľa ustanovení, právnych otázok, skutkového stavu a spisových značiek. Zahrň aj odlišné právne názory.
- Priorita: oficiálne súdne portály, najmä https://www.nssud.sk/rozhodovacia-cinnost/ a ďalšie zdroje podľa ZDROJE.md.
- Nájdený kandidát nie je overený právny záver. Over súd, spisovú značku, dátum, ECLI (ak dostupné), úplné znenie, bod alebo stranu a výsledok prípadného prieskumu, pokiaľ je dostupný.
- Rozlišuj tvrdenia účastníkov, obsah dôkazov, skutkové zistenia, právny záver súdu a vlastný výklad. Zohľadni právnu váhu, odlišný skutkový stav a historické znenie zákona.
- Neoverený stav výslovne označ. Nevymýšľaj citácie ani odkazy.
- Duplicity identifikuj podľa ECLI, prípadne súdu, spisovej značky a dátumu.

## Kontrola a ochrana údajov

- Rozlišuj stav záznamu: kandidát, technicky spracovaný, zdrojovo overený, odborne schválený.
- Originály nemeň. Do verejného repozitára neprenášaj neverejné dokumenty, osobné údaje, súkromné odkazy ani obsah interných spisov.
- Odborné schválenie vykonáva človek. Pri nedostatku podkladov výslovne pomenuj hranice záveru.

## Výstup

Záver, rozhodujúce skutkové predpoklady, právna norma a časové znenie, judikatúra s konkrétnymi zdrojmi, aplikácia na skutok a zostávajúce neistoty. Úradný text spracuj v súvislých odsekoch.
