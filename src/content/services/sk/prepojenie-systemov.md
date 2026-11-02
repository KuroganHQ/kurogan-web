---
service: integracia
lang: sk
translationKey: integracia
title: 'Prepojenie e-shopu s Pohodou, Money S3 a skladom'
description: 'API prepojenie e-shopu, účtovníctva, fakturácie, pokladne a skladu: WooCommerce, Shoptet, Pohoda, Money S3, SuperFaktúra, Dotypos. Údaje zadáte raz.'
h1: 'Prepojenie systémov cez API'
intro: 'E-shop, fakturácia, účtovníctvo a sklad pracujú s tými istými údajmi, zadanými raz. Gyronu len odpisovanie objednávok zo skladu šetrí 35+ hodín za štvrťrok.'
faq:
  - q: 'Viete prepojiť WooCommerce alebo Shoptet s Pohodou, Money S3 či SuperFaktúrou?'
    a: 'Väčšinou áno. Rozhoduje, čo ktorý systém dovolí čítať a zapisovať: API, webhooky alebo XML import a export. Na 30-minútovom hovore zdarma sa pozrieme na vaše systémy a povieme vám, ktorým smerom môžu údaje tiecť.'
  - q: 'Čo je API prepojenie?'
    a: 'Dva systémy si vymieňajú údaje samy, cez rozhranie, ktoré na to majú. Objednávka z e-shopu sa bez prepisovania stane faktúrou v účtovníctve a odpisom zo skladu.'
  - q: 'Stačí hotový doplnok, alebo treba prepojenie na mieru?'
    a: 'Ak doplnok pokryje váš postup, použite ho. Prepojenie na mieru sa oplatí, keď majú údaje tiecť oboma smermi, keď sa sklad musí odpísať práve raz, alebo keď vaše pravidlá nastavenia doplnku nepokryjú.'
  - q: 'Čo sa stane, keď jeden zo systémov nefunguje?'
    a: 'Rátame s tým od začiatku. Pri Gyrone prídu zmeny cez webhooky do pár sekúnd a úplná synchronizácia každých 15 minút dobehne všetko, čo webhook vynechal. Objednávka sa zo skladu odpíše práve raz, aj keď ju niekto uloží znova.'
  - q: 'Ako dlho trvá prepojenie?'
    a: 'Závisí od systémov a od toho, čo má kam tiecť. Prepojenie pre Gyron trvalo týždeň vývoja a dva dni testovania. Plán a cenu dostanete po krátkej analýze, ešte pred začiatkom prác.'
  - q: 'Kto sa o prepojenie postará, keď sa jeden zo systémov zmení?'
    a: 'Ak chcete, my. Pri prepojeniach v našej správe reagujeme na nahlásený problém do 30 minút nonstop a kritickú chybu v produkcii opravíme do pár hodín, podľa SLA. Každú opravu pred nasadením kontroluje človek.'
---

## Poznáte to?

- **Objednávky z e-shopu niekto ručne prepisuje do fakturácie.** Každú, každý deň, s preklepmi, ktoré potom niekto hľadá.
- **E-shop hlási „skladom“, sklad hlási „vypredané“.** Zákazník sa to dozvie po zaplatení a vy strávite poobedie ospravedlňovaním.
- **Cena sa zmení v pokladni, ale nie v e-shope.** Niekto ju kontroluje produkt po produkte a aj tak niečo prekĺzne.
- **CRM, fakturácia aj sklad majú každý inú verziu pravdy.** Každý report začína otázkou, ktoré číslo platí.

Prepisovanie vyzerá lacno, lebo je rozdrobené do mnohých malých chvíľ. Pri piatich minútach na objednávku a dvadsiatich objednávkach denne je to vyše osem hodín týždenne, a to ešte nerátame chyby.

## Čo urobíme

Systémy prepojíme tak, aby sa údaje zapísali raz a všade platili rovnako.

1. **30 min hovor zdarma.** Poviete nám, aké systémy používate a kde sa údaje prepisujú. My vám povieme, či a ako sa dajú prepojiť.
2. **Krátka analýza.** Pri každom údaji rozhodneme, ktorý systém je zdroj pravdy, ktorým smerom údaj tečie a čo sa stane, keď jedna strana nefunguje.
3. **Prepojenie.** Postavíme ho na tom, čo ktorý systém ponúka: API, webhooky alebo XML import a export. Pred spustením ho otestujeme na vašich skutočných dátach.
4. **Starostlivosť po spustení.** Systémy menia svoje rozhrania. Ak chcete, prepojenie strážime a opravíme ho, keď sa na niektorej strane niečo zmení.

Napríklad: e-shop na **WooCommerce** alebo **Shoptete**, účtovníctvo v **Pohode** alebo **Money S3**, fakturácia v **SuperFaktúre**, pokladňa **Dotypos**, CRM alebo skladový program.

## Čo dostanete

- **Jeden zdroj pravdy namiesto troch tabuliek.** Sklad, ceny aj objednávky sedia vo všetkých systémoch.
- **Späť hodiny týždenne** a žiadne chyby z prepisovania.
- **Prepojenie, ktoré prežije zlý deň:** vynechané správy sa dobehnú a objednávka sa nikdy nespracuje dvakrát.
- **Kód aj dokumentáciu.** Patria vám.

## Príklad z praxe: Gyron

Gyron predáva potreby pre chovateľov a záhradu cez e-shop na WooCommerce a v predajni cez pokladňu Dotypos. Skutočný sklad a ceny boli v pokladni. Správca e-shopu ich prenášal ručne a každú objednávku odpisoval zo skladu v pokladni tiež ručne, aspoň 5 minút na objednávku.

Postavili sme doplnok pre WordPress, ktorý prepája Dotypos a WooCommerce oboma smermi. Sklad, ceny a EAN kódy prechádzajú z pokladne do e-shopu do pár sekúnd a každá objednávka odpíše svoje položky zo skladu v pokladni práve raz. Len odpisovanie objednávok zo skladu ušetrí pri opatrnom odhade 35+ hodín za štvrťrok.

## Ako rýchlo

Pre nové prepojenie nemáme jedno číslo: závisí od systémov na oboch stranách. Prepojenie pre Gyron trvalo týždeň vývoja a dva dni testovania. Plán a cenu dostanete ešte pred začiatkom.

Keď prepojenie beží a máme ho v správe, platia bežné časy: reakcia na nahlásený problém do 30 minút nonstop a oprava kritickej chyby v produkcii do pár hodín, podľa SLA. Každú opravu pred nasadením kontroluje človek. Väčšina zmien, napríklad nové pole alebo nové pravidlo, je hotová do 2 dní; väčšiu zmenu rozdelíme a jej prvá použiteľná časť je vonku do 2 dní.
