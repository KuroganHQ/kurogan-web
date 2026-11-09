---
title: 'Odišiel vám programátor alebo dodávateľ: čo teraz'
description: 'Čo urobiť, keď vývojár alebo dodávateľ softvéru skončí: ako zabezpečiť prístupy, čo si vyžiadať pri odovzdaní a ako vybrať, kto systém prevezme.'
lang: sk
translationKey: developer-left
service: prevzatie
pubDate: 2026-11-09
draft: false
---

Programátor, ktorý vám systém robil, dal výpoveď. Alebo dodávateľ oznámil, že s projektom končí, prestal odpovedať, či zdvojnásobil cenu. Systém zatiaľ beží, ale nikto ďalší nevie, ako funguje, kde beží a čo robiť, keď spadne.

Článok je pre majiteľa firmy alebo vedúceho prevádzky, ktorý je práve v tejto situácii. Ukážeme, čo zabezpečiť v prvom týždni, čo si vyžiadať pri odovzdaní, čomu sa vyhnúť a ako vybrať, kto systém prevezme. Na konci je kontrolný zoznam, ktorý môžete rovno prejsť.

## Prvý týždeň: zabezpečte prístupy

Kým je s pôvodným človekom ešte kontakt, najdôležitejšie sú prístupy. Bez nich sa systém nedá opraviť ani presunúť. Spíšte, kde sú:

- **Zdrojový kód.** Repozitár (GitHub, GitLab, Bitbucket alebo iný) a kto je jeho vlastníkom.
- **Servery a hosting.** Kde systém beží, na koho účte a kto ho platí.
- **Doména a DNS.** Na koho meno je doména registrovaná a kedy jej končí platnosť.
- **Databázy a zálohy.** Kde sú dáta, či sa zálohujú a či sa zo zálohy dá naozaj obnoviť.
- **Služby tretích strán.** Platobná brána, odosielanie e-mailov, SMS, mapy, účtovný systém, aplikácie v obchodoch. Každá má vlastný účet a kľúče.
- **Heslá a kľúče.** Kde sú uložené a kto všetko ich pozná.

Ideálne je, keď je všetko na účtoch vašej firmy a pôvodný človek má len pridelený prístup. Ak je niečo na jeho mene, požiadajte o prevod teraz, kým spolupracuje.

## Zistite, čo vám patrí

Pozrite sa do zmluvy. Dôležité sú dve otázky: patrí vám zdrojový kód, alebo máte len licenciu na používanie, a je dodávateľ povinný pri skončení odovzdať kód, dokumentáciu a prístupy. Ak zmluva chýba alebo je nejasná, požiadajte o odovzdanie písomne a ak si nie ste istí, poraďte sa s právnikom.

## Čo si vyžiadať pri odovzdaní

- Kompletný zdrojový kód vrátane histórie zmien, nie len aktuálne súbory.
- Postup, ako sa systém nasadzuje a spúšťa.
- Zoznam serverov, služieb a účtov s prístupmi.
- Aktuálnu zálohu databázy.
- Akúkoľvek dokumentáciu, aj neúplnú, a zoznam známych chýb.
- Hodinu-dve rozhovoru s tým, kto systém pozná. Aj krátky hovor ušetrí dni hľadania.

Nevadí, ak niečo z toho chýba. Dá sa to dohľadať v kóde. Čím viac však dostanete teraz, tým lacnejšie bude prevzatie.

## Čomu sa vyhnúť

- **Nemeňte nič v panike.** Systém, ktorý beží, nechajte bežať, kým mu niekto nerozumie.
- **Nenechajte vypršať doménu ani hosting.** Vypnutý server alebo stratená doména je horší problém ako odchod programátora.
- **Nemeňte heslá naslepo.** Ak niekomu treba odobrať prístup, zistite najprv, ktoré prepojenia ho používajú, inak môžete zastaviť napríklad platby.
- **Nekupujte prepis skôr, ako niekto systém preverí.** Nový dodávateľ, ktorý navrhne všetko prepísať bez toho, aby videl kód, nevie, čo by prepisoval.

## Ako vybrať, kto systém prevezme

Pýtajte sa nového dodávateľa:

- **Začnete auditom?** Kto sľúbi cenu a termíny bez toho, aby videl kód, háda.
- **Budú kód a prístupy na našich účtoch?** Inak sa o pár rokov ocitnete v rovnakej situácii.
- **Vadí vám technológia, na ktorej systém beží?** Dobrý dodávateľ sa vie zorientovať v cudzom kóde na rôznych technológiách. Dnes mu pri tom pomáha aj AI.
- **Kedy navrhujete prepis?** Správna odpoveď je „až keď vieme, že oprava nestačí“, nie „hneď“.
- **Ako uvidíme, na čom pracujete?** Mali by ste vidieť stav každej požiadavky bez toho, aby ste sa museli pýtať.
- **Ako rýchlo reagujete na chybu?** A je to v zmluve?

## Kontrolný zoznam

- Viem, kde je zdrojový kód, a mám k nemu prístup.
- Viem, kde systém beží, a hosting aj doména sú zaplatené a na mene firmy.
- Mám aktuálnu zálohu databázy, ktorú niekto skúsil obnoviť.
- Mám zoznam služieb tretích strán a prístupy k nim.
- Viem, čo mi podľa zmluvy patrí.
- Mám od pôvodného človeka aspoň krátky popis, ako systém funguje.

Ak neplatia prvé dva body, začnite nimi ešte dnes.

## Ako začať

1. Prejdite kontrolný zoznam a zabezpečte prístupy, kým je pôvodný človek k dispozícii.
2. Spíšte, čo systém robí a čo na ňom treba zmeniť najskôr.
3. Popíšte nám svoj systém. Počas bezplatného 30-minútového hovoru vám povieme, či ho vieme prevziať a čo na to budeme potrebovať. Viac o tom, ako prevzatie prebieha: [Prevzatie softvéru od iného dodávateľa](/sk/sluzby/prevzatie-softveru/).
