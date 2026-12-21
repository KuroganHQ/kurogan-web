---
title: 'Ako overiť opravu e-shopu pred prevzatím?'
description: 'Overte opravu e-shopu pred prevzatím pomocou testovacej objednávky a tabuľky na porovnanie skladu v pokladni a e-shope.'
lang: sk
translationKey: verify-online-store-fix
service: podpora
pubDate: 2026-12-21
draft: true
---

V bezpečnom teste zopakujte kroky, pri ktorých sa chyba prejavovala. Opravu e-shopu prevezmite, len ak sa chyba nevráti a všetky dohodnuté povinné kontroly dopadnú podľa očakávania. Pri oprave skladu nestačí, že objednávka prešla. Skontrolujte, či sa správny tovar odpísal raz, ďalšie uloženie nič nezmenilo a storno vrátilo kus do skladu, ak to tak máte dohodnuté.

## Čo si dohodnúť skôr, než otvoríte testovaciu objednávku?

1. **Ktoré kroky zopakujete?** Ak sa sklad pred opravou znížil druhý raz pri uložení tej istej objednávky, zopakujte práve toto uloženie a overte, že sklad už druhý raz neklesne.
2. **Kedy a čo sa má zmeniť?** Zapíšte stav objednávky, ktorý spúšťa odpis, a dohodnite sa, čo má so skladom urobiť storno. Určte, kde v pokladni a e-shope uvidíte výsledok a dokedy sa má zmena prejaviť v oboch systémoch. Ak si nie ste istí, odkiaľ skladový údaj prichádza, pomôže [sprievodca prepojením e-shopu so skladom](/sk/blog/prepojenie-woocommerce-money-s3-pohoda-superfaktura/).
3. **Kde sa dá testovať bez zásahu do prevádzky?** Vypýtajte si od dodávateľa testovacie prostredie a testovacie údaje. Overte, že skúška nezmení skutočný sklad, nevykoná platbu, nespustí expedíciu ani neodošle správu zákazníkovi. Krok, ktorý neviete spraviť bezpečne, označte ako **neoverený**.

## Čo naozaj opisuje prípad Gyron?

V [prípadovej štúdii Gyron: WooCommerce a Dotypos](/sk/pripadove-studie/gyron-prepojenie-dotypos-woocommerce/) (overené 21. decembra 2026) opisujeme prepojenie, ktoré pri zvolenom stave objednávky odpíše položky v Dotypose iba raz, aj po opätovnom uložení. Pri zrušení alebo refundácii sa sklad vráti. Prehľad spárovaných produktov ukazuje ceny a zásoby z e-shopu a pokladne vedľa seba a zvýrazňuje rozdiely.

Po vývoji nasledovali dva dni testovania. To je údaj o tomto projekte, nie odporúčaná dĺžka kontroly ani záruka. Verejná prípadovka neobsahuje testovací protokol ani neuvádza, ktoré kroky tím skúšal samostatne. Tabuľka nižšie preto nie je záznam z Gyronu.

## Čo má majiteľ vidieť pri objednávke, opakovanom uložení a storne?

**Ilustračný príklad:** V pokladni aj e-shope sledujte ten istý spárovaný produkt. V ukážke má pred objednávkou 10 kusov v oboch systémoch a storno vracia objednaný kus do skladu. To, čo má spraviť refundácia, si dohodnite zvlášť, ak patrí do opravy.

Pred vytvorením objednávky doplňte: **produkt alebo SKU:** ___ · **stav spúšťajúci odpis:** ___ · **miesto kontroly v pokladni a e-shope:** ___ · **dohodnutý čas na zosúladenie:** ___. Pole **ID testovacej objednávky:** ___ vyplňte až po vytvorení objednávky. Nepoužívajte údaje zákazníkov.

| Krok | Očakávanie: pokladňa / e-shop | Skutočnosť: stav objednávky, čas kontroly, pokladňa / e-shop | Prešlo / neprešlo / neoverené |
| --- | --- | --- | --- |
| Pred vytvorením objednávky odčítajte a zapíšte sklad v oboch systémoch. | 10 / 10 | ___ | ___ |
| Vytvorte testovaciu objednávku na jeden kus a zapíšte pridelené ID. Ak prvý stav ešte nespúšťa odpis, prepnite objednávku do dohodnutého stavu. | 9 / 9 | ___ | ___ |
| Znova uložte tú istú objednávku. Nevytvárajte ďalšiu. | 9 / 9 | ___ | ___ |
| Stornujte tú istú objednávku. | 10 / 10 | ___ | ___ |

Po každom kroku, kde sa majú zásoby zosúladiť, porovnajte ten istý produkt na dohodnutých miestach po uplynutí dohodnutého času. Zapíšte, čo vidíte v oboch systémoch, aj keď čísla nesedia. Ak pôvodný problém nie je medzi riadkami, pridajte preň samostatný povinný krok.

## Kedy opravu prevziať a čo poslať späť?

**Rozhodnutie: prebrať / zatiaľ neprebrať** ___ · **dôvod:** ___

Opravu prevezmite v dohodnutom rozsahu, ak prešli všetky povinné kroky vrátane kontroly pôvodného problému. Ak po ďalšom uložení vidíte v pokladni 8 namiesto 9, hodnoty v oboch systémoch sa včas nezhodujú alebo povinný krok zostal neoverený, opravu zatiaľ nepreberajte.

Dodávateľovi pošlite príslušný riadok s očakávaným a skutočným výsledkom a ID testovacej objednávky. Vypýtajte si opravu alebo pri neoverenom kroku dôkaz z bezpečného testu. Potom kontrolu zopakujte. Ak sa problém prejavuje len niekedy, pomôže postup, [ako nahlásiť občasnú chybu](/sk/blog/ako-nahlasit-obcasnu-chybu/). Prevzatím potvrdzujete dohodnutú opravu, nie bezchybnosť celého e-shopu.

Riešite opravu e-shopu? [Popíšte nám problém.](/sk/sluzby/sprava-a-podpora/)
