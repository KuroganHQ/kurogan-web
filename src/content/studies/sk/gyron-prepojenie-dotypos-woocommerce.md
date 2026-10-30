---
title: 'Gyron: e-shop a pokladňa s rovnakým skladom, bez prepisovania'
description: 'E-shop Gyronu a pokladňa Dotypos si sklad, ceny a zľavy posielajú samy. Len odpisovanie objednávok ušetrí podľa opatrného odhadu viac ako 35 hodín za štvrťrok.'
lang: sk
translationKey: gyron-dotypos
client: Gyron
industry: E-shop s potrebami pre farmu a záhradu
service: integracia
problem: 'Gyron predáva cez internet potreby pre chov hydiny a farmu, záhradu a krmivá. V katalógu má 688 produktov. Skutočný sklad a ceny viedla pokladňa Dotypos. Správca e-shopu ručne kontroloval SKU a cenu každého produktu a prepisoval ceny a zľavy, no dostupnosť sa ustrážiť nedala, takže si zákazníci často objednali tovar v zlej cene alebo taký, ktorý nebol skladom. K tomu sa každá objednávka musela ručne odpísať zo skladu v pokladni, najmenej 5 minút na objednávku.'
whatWeDid: 'Postavili sme plugin pre WordPress, ktorý prepojil Dotypos a WooCommerce oboma smermi. Sklad, dostupnosť, ceny a EAN kódy idú z pokladne do e-shopu a každá objednávka odpíše svoje položky zo skladu v Dotypose práve raz.'
result:
  value: '35+ h'
  label: 'za štvrťrok ušetrených len na odpisovaní objednávok'
timeline:
  - label: 'Vývoj: obojsmerná synchronizácia a párovanie produktov'
    duration: '1 týždeň'
  - label: 'Testovanie'
    duration: '2 dni'
  - label: 'Nasadené na gyronshop.sk'
    duration: 'V prevádzke'
technologies: ['WordPress', 'WooCommerce', 'PHP 8.1', 'Dotypos API', 'Webhooky', 'Action Scheduler']
quote:
  text: 'Predtým som musel pri každom produkte ručne kontrolovať SKU a predajnú cenu, no všetko sa ustrážiť nedalo, hlavne dostupnosť, takže si ľudia často objednali tovar v zlej cene alebo taký, ktorý nebol skladom. Odkedy systém beží, so stavom skladu, označením tovaru ani cenami nemám takmer žiadnu starosť, všetko je automatické. Výsledná cena bola polovičná oproti dohodnutému stropu a hotové to bolo skôr, ako sme sa dohodli.'
  author: Adam Jurik
  role: admin e-shopu Gyronshop.sk
consent: true
date: 2026-10-30
draft: false
---

E-shop [gyronshop.sk](https://gyronshop.sk) beží na WooCommerce, pokladňa na Dotypose. Do júla 2026 ich spájal jedine človek, ktorý prepisoval čísla.

## Čo teraz beží samo

- **Z pokladne do e-shopu.** Sklad, dostupnosť, bežná a akciová cena a EAN kódy prichádzajú z Dotyposu. Zmena v pokladni sa cez webhooky dostane do e-shopu za pár sekúnd a celá synchronizácia každých 15 minút zachytí, čo by webhook vynechal. Sklad, ceny ani zľavy v e-shope už nikto ručne neupravuje.
- **Z e-shopu do pokladne.** Keď objednávka dosiahne stav, ktorý si obchod zvolil, jej položky sa odpíšu zo skladu v Dotypose. Práve raz, aj keď sa objednávka uloží znova. Zrušená alebo refundovaná objednávka sklad vráti.
- **Párovanie.** Plugin ku každému produktu v e-shope nájde jeho náprotivok v Dotypose podľa SKU a EAN alebo PLU kódu. Neprekážajú mu veľké a malé písmená, oddeľovače ani úvodné nuly, takže `0484` sa spáruje s `484`. Keď si zhodou nie je istý, nehádá. Dvojica počká na obrazovke na kontrolu, kde ju jedným klikom potvrdíte alebo zamietnete.
- **Kontrola.** Prehľad spárovaných produktov ukazuje cenu a sklad z e-shopu a z pokladne vedľa seba a zvýrazní každý rozdiel. Chyby sa zapisujú do logov WooCommerce.

## Čo ostáva vo WooCommerce

Plugin produkty nevytvára. Názvy, popisy, fotky, kategórie a SEO ostávajú vo WooCommerce, kde ich tím upravuje. Dotypos riadi len to, čo sa mení pri pokladni: sklad, cenu a EAN.

## Čísla

Za posledný štvrťrok prišlo do e-shopu 416 objednávok. Pred pluginom zamestnanci každú z nich odpísali zo skladu v pokladni ručne, podľa odhadu samotného obchodu najmenej 5 minút na objednávku. To je zhruba 35 hodín za štvrťrok, a to je spodná hranica: v tých 416 objednávkach bolo 1 746 produktov a objednávka s viacerými položkami trvala dlhšie.

Dnes to nerobí nikto. Objednávka odpíše svoje položky sama, keď dosiahne zvolený stav.

Aj ceny a zľavy sa predtým do e-shopu prepisovali ručne. Dnes je cena alebo akciová cena zmenená v pokladni v e-shope do pár sekúnd.

## Ako to prebiehalo

Vopred sme sa dohodli, čo má plugin vedieť, a na cenovom strope. Výsledná cena vyšla na polovicu. Dohodnutý odhad bol mesiac. Vývoj trval týždeň, od 16. do 22. júla 2026, a testovanie ďalšie dva dni.

## Pre koho sa to hodí

Pre e-shopy na WordPresse a WooCommerce, ktoré vedú sklad v Dotykačke (Dotypos) a nechcú platiť mesačné predplatné za konektor. Plugin ponúkame za ročnú licenciu. Komunikuje priamo s API Dotyposu, takže ho na požiadanie prispôsobíme tomu, ako funguje váš e-shop. [Napíšte nám](/sk/#kontakt), čo váš e-shop potrebuje.
