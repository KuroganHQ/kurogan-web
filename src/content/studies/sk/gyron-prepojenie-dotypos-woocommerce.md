---
title: 'Gyron: e-shop a pokladňa s rovnakým skladom, bez prepisovania'
description: 'E-shop Gyronu a pokladňa Dotypos si sklad, ceny a zľavy posielajú samy. Len odpisovanie objednávok ušetrí podľa opatrného odhadu viac ako 35 hodín za štvrťrok.'
lang: sk
translationKey: gyron-dotypos
client: Gyron
industry: E-shop s potrebami pre farmu a záhradu
service: integracia
problem: 'Gyron predáva cez internet potreby pre chov hydiny a farmu, záhradu a krmivá. V katalógu má 688 produktov. Skutočný sklad a ceny viedla pokladňa Dotypos. Zamestnanci ručne prepisovali ceny a zľavy do e-shopu a každú objednávku odpisovali zo skladu v pokladni sami, najmenej 5 minút na objednávku.'
whatWeDid: 'Postavili sme plugin pre WordPress, ktorý prepojil Dotypos a WooCommerce oboma smermi. Sklad, dostupnosť, ceny a EAN kódy idú z pokladne do e-shopu a každá objednávka odpíše svoje položky zo skladu v Dotypose práve raz.'
result:
  value: '35+ h'
  label: 'za štvrťrok ušetrených len na odpisovaní objednávok'
timeline:
  - label: 'Napojenie na Dotypos, synchronizácia skladu a cien'
    duration: '1 deň'
  - label: 'Automatické a ručné párovanie produktov, vracanie skladu'
    duration: '6 dní'
  - label: 'Webhooky, synchronizácia EAN, nasadené'
    duration: '1 týždeň'
technologies: ['WordPress', 'WooCommerce', 'PHP 8.1', 'Dotypos API', 'Webhooky', 'Action Scheduler']
consent: true
date: 2026-10-30
draft: true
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
