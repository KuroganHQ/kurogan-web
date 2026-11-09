---
title: 'Prepísať alebo opraviť starý systém?'
description: 'Kedy sa prepis softvéru od nuly naozaj oplatí, kedy stačí systém opraviť a rozvíjať ďalej a ako ho zmeniť po častiach bez rizika. S kontrolným zoznamom.'
lang: sk
translationKey: rewrite-or-fix
service: refaktor
pubDate: 2026-11-09
draft: false
---

Starý systém je pomalý na zmeny, padá a nikto sa ho nechce dotknúť. Dodávateľ navrhne riešenie: zahodiť ho a napísať nový. Na papieri to znie rozumne. V praxi je prepis od nuly jedno z najdrahších a najrizikovejších rozhodnutí, aké firma so softvérom urobí.

Článok je pre majiteľa firmy alebo vedúceho prevádzky, ktorý má na stole ponuku na prepis a nevie, či ju prijať. Ukážeme, čo prepis stojí nad rámec ponuky, kedy sa naozaj oplatí, kedy stačí systém opraviť a ako ho zmeniť po častiach. Na konci je kontrolný zoznam, podľa ktorého sa rozhodnete sami.

## Prečo prepis láka

Nový systém sľubuje čistý štart. Moderná technológia, žiadne staré chyby, kód, ktorému niekto rozumie. Vývojári radšej píšu nový kód, ako čítajú cudzí, a starý systém vyzerá horšie, než v skutočnosti je, práve preto, že ho nikto nečíta rád.

Lenže starý systém nie je len zlý kód. Je v ňom roky skúseností vašej firmy: výnimky pre konkrétnych zákazníkov, opravy chýb, na ktoré sa už nikto nepamätá, pravidlá, ktoré nikde inde nie sú zapísané.

## Čo stojí prepis a v ponuke to nevidno

- **Mesiace bez úžitku.** Nový systém sa nedá použiť, kým nevie všetko podstatné, čo vie starý. Dovtedy platíte vývoj a nedostávate nič nové.
- **Dva systémy naraz.** Starý musí bežať ďalej a firma v ňom potrebuje zmeny. Každú zmenu treba spraviť dvakrát alebo ju odložiť.
- **Pohyblivý cieľ.** Kým sa nový systém píše, starý sa mení. Zadanie z prvého mesiaca na konci neplatí.
- **Zabudnuté pravidlá.** Výnimku, ktorú niekto pred rokmi dopísal do starého kódu, nový systém nepozná. Zistíte to, až keď sa na nej pokazí faktúra alebo objednávka.
- **Migrácia dát.** Roky dát v starom formáte treba preniesť bez straty. To býva samostatný projekt.

Preto sa prepisy predlžujú a predražujú častejšie, než sa zmestia do pôvodnej ponuky.

## Kedy sa prepis naozaj oplatí

Sú situácie, keď je nový systém správna voľba:

- **Technológia je mŕtva a nedá sa z nej vyjsť postupne.** Nemá bezpečnostné opravy, nebeží na súčasných serveroch a nedá sa po častiach nahradiť.
- **Systém je malý a dobre ho poznáte.** Prepísať jednoduchý nástroj, ktorého pravidlá viete vymenovať, je iné ako prepísať jadro firmy.
- **Firma sa zmenila natoľko, že stará logika neplatí.** Ak by ste aj tak menili väčšinu pravidiel, nie je čo zachraňovať.
- **Zdrojový kód neexistuje.** Ak ho nemáte a nedá sa získať, niet čo opravovať.

Aj vtedy sa oplatí prepisovať po častiach, nie všetko naraz.

## Kedy stačí opraviť a rozvíjať

Častejšie je problém inde, ako sa zdá. Systém robí správne veci, len sa nedá bezpečne meniť. Typické znaky:

- **Pravidlá v systéme sú správne,** problém je rýchlosť zmien a chyby po každej úprave.
- **Chýbajú testy,** takže každá zmena je skok do tmy.
- **Systém pozná jeden človek** alebo nikto, lebo vývojár odišiel.
- **Technológia je stará, ale má cestu ďalej,** napríklad novšiu verziu jazyka alebo frameworku.

Toto všetko sa dá vyriešiť bez prepisu: testami, dokumentáciou, aktualizáciou a upratovaním častí, ktoré bolia najviac.

## Tretia cesta: po častiach

Medzi „nechať tak“ a „prepísať všetko“ je cesta, ktorá funguje najčastejšie:

1. **Najprv porozumieť.** Audit kódu, dát a infraštruktúry. Dnes pri ňom pomáha AI, ktorá cudzí kód prečíta a zhrnie rýchlejšie ako človek, aj na starej technológii.
2. **Potom testy.** Automatické testy zachytia, čo systém robí dnes, vrátane výnimiek, na ktoré sa zabudlo. Od tej chvíle si všimnete, keď niečo pokazíte.
3. **Aktualizovať základ.** Novšia verzia jazyka, knižníc a servera, krok po kroku, s testami.
4. **Upratať, čo bolí najviac.** Obrazovku, s ktorou tím denne zápasí, najpomalší report, modul, ktorý sa najčastejšie mení.
5. **Nahradiť len to, čo sa nedá zachrániť.** Jednu časť naraz, kým zvyšok beží ďalej.

Každý krok ide do produkcie samostatne a firma z neho má úžitok hneď. Ak sa niečo pokazí, je to malá zmena, ktorá sa dá vrátiť.

## Kontrolný zoznam pred rozhodnutím

- Viem, čo presne mi na systéme vadí: rýchlosť zmien, chyby, výkon, bezpečnosť, alebo naozaj technológia.
- Mám zdrojový kód a prístupy k serverom a dátam.
- Viem, či má technológia ešte bezpečnostné opravy a cestu na novšiu verziu.
- Niekto, kto systém nerobil, ho prešiel a povedal, v akom je stave.
- Ponuka na prepis počíta s behom dvoch systémov naraz a s migráciou dát.
- Viem, čo dostanem po prvom mesiaci, nie len na konci projektu.

Ak neplatí štvrtý bod, nerozhodujte sa ešte. Najprv nechajte systém preveriť.

## Ako začať

1. Spíšte, čo vám na systéme najviac vadí a čo by ste v ňom chceli zmeniť ako prvé.
2. Prejdite kontrolný zoznam a poznačte si body, ktoré zatiaľ neplatia.
3. Popíšte nám svoj systém. Počas bezplatného 30-minútového hovoru vám povieme, či ho vieme zmeniť bez prepisu, a po audite dostanete plán po krokoch s cenou ku každému. Viac o tom, ako to robíme: [Modernizácia starého systému bez prepisu](/sk/sluzby/modernizacia-systemov/).
