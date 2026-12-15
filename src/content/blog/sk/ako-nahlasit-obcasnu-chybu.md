---
title: 'Čo priložiť k hláseniu chyby, aby ju vývojár vedel zopakovať?'
description: 'Skopírujte si šablónu na hlásenie občasnej chyby, pozrite si vyplnený príklad a zistite, prečo správca potrebuje čas výskytu.'
lang: sk
translationKey: report-intermittent-bug
service: podpora
pubDate: 2026-12-14
draft: true
---

Do hlásenia chyby napíšte, kde nastala, čo ste urobili, čo ste čakali a čo sa stalo namiesto toho. Ak sa neobjaví zakaždým, uveďte čas výskytu s časovým pásmom a čo chyba blokuje. Správca môže podľa času a prostredia hľadať súvisiacu udalosť. Interné logy mu posielať nemusíte.

## Čo napísať do hlásenia?

Pomenujte obrazovku alebo funkciu a kroky očíslujte. Ak poznáte prostredie (produkcia alebo test), zariadenie či prehliadač, dopíšte ich. Chybovú hlášku prepíšte bez citlivých údajov. Ak chcete pridať snímku, orežte ju na podstatnú časť a zakryte údaje zákazníkov. Neposielajte heslá, prístupové tokeny ani celé logy. Ak prílohu neviete bezpečne očistiť, neprikladajte ju.

Skopírujte si túto šablónu. Ak niečo neviete, napíšte „neviem“.

```text
Kde a v akom prostredí (obrazovka, produkcia/test, zariadenie alebo prehliadač):
Kroky:
1.
2.
Čo som očakával:
Čo sa stalo (vrátane bezpečného znenia hlášky):
Prvý a posledný známy výskyt (dátum, čas, pásmo):
Ako často sa chyba objavila a čo bolo inak, keď krok prešiel:
Dopad na prevádzku:
Príloha (voliteľná, bez citlivých údajov):
```

## Čo ak sa chyba neobjaví zakaždým?

Zapíšte, kedy sa chyba stala, nie kedy píšete hlásenie. Ak neviete presný čas, stačí približný interval s pásmom. Ak ste chybu nedokázali zopakovať, povedzte to. Ak poznáte počet pokusov, uveďte ho a dopíšte, čo sa pri úspešnom pokuse líšilo, ak ste si niečo všimli.

Ak chyba zastavila prácu, pošlite cez dohodnutý kanál hneď to, čo viete: kde je problém, odkedy o ňom viete a čo stojí. Kroky alebo snímku môžete doplniť neskôr. Platbu ani iný nevratný krok neopakujte len preto, aby ste získali dôkaz.

## Ako vyzerá vyplnené hlásenie?

*Ilustračný príklad:*

- **Kde:** Sklad, produkcia, Chrome na notebooku.
- **Kroky:** 1. V Sklade otvorím Export. 2. Vyberiem Dnes. 3. Kliknem na Stiahnuť CSV.
- **Čo som očakával:** Stiahne sa súbor CSV.
- **Čo sa stalo:** Zobrazí sa „Export sa nepodaril“ a súbor sa nestiahne.
- **Kedy a ako často:** Prvýkrát 10. 12. 2026 o 09:14 SEČ. Medzi 09:14 a 09:21 SEČ chyba nastala pri dvoch z piatich pokusov. Pri úspešných pokusoch som si rozdiel nevšimol.
- **Dopad:** Sklad dočasne pripravuje podklady ručne.

## Čo potom spraví správca?

Ak už máte systém v našej správe, chybu zadáte v Kumibe, kde vidíte aj stav hlásenia. Čas a prostredie nám pomáhajú zúžiť hľadanie: pri príklade vyššie by sme v dostupných záznamoch hľadali chybu exportu na produkcii v uvedenom intervale. Ak nájdeme súvisiacu udalosť, priradíme ju k hláseniu. Aj bez nej sa podľa postupu pokúsime chybu zopakovať pred zásahom do kódu. Opravu pred nasadením kontroluje človek.

Pri [správe a podpore softvéru](/sk/sluzby/sprava-a-podpora/) je reakcia do 30 minút nonstop čas na prevzatie hlásenia a začiatok riešenia, nie čas na opravu. Oprava kritickej chyby v produkcii do pár hodín závisí od dohodnutej SLA a týka sa systémov, ktoré sme dodali alebo spravujeme.

Ak váš systém ešte nespravujeme, popíšte nám problém. Pri [prevzatí softvéru od pôvodného dodávateľa](/sk/sluzby/prevzatie-softveru/) najprv systém preveríme auditom, až potom sa dohodneme na lehotách. Ak ešte riešite, ako správu zabezpečiť, pozrite si, [kedy stačí externá správa](/sk/blog/php-programator-alebo-externa-sprava/).
