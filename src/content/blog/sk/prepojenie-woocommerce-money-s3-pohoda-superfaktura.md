---
title: 'Ako prepojiť WooCommerce s Money S3, Pohodou alebo SuperFaktúrou'
description: 'Prepojenie e-shopu na WooCommerce alebo Shoptete s Money S3, Pohodou, SuperFaktúrou a skladom: doplnky, API, XML a webhooky. Kedy stačí doplnok a kedy nie.'
lang: sk
translationKey: woocommerce-integration
service: integracia
pubDate: 2026-11-03
updatedDate: 2026-11-04
---

Do e-shopu príde objednávka. Niekto ju prepíše do fakturácie, potom ju odpíše zo skladu v účtovníctve a večer ešte skontroluje, či stav skladu v e-shope sedí. Pri dvadsiatich objednávkach denne a piatich minútach na každú je to vyše osem hodín týždenne. A stačí jeden preklep, aby si zákazník kúpil tovar, ktorý už nemáte.

Money S3, Pohoda aj SuperFaktúra sa s e-shopom prepojiť dajú, každý systém inou cestou a každá cesta má svoje hranice. V článku prejdeme, čo ktorý systém podľa vlastnej dokumentácie ponúka, kedy vám stačí hotový doplnok a kedy sa oplatí prepojenie na mieru. Na konci je príklad z praxe: e-shop Gyron a pokladňa Dotypos. Odkazy na dokumentáciu výrobcov sú pri každom tvrdení a v zozname zdrojov na konci.

## Najprv si ujasnite tri veci

Doplnok vyberiete ľahšie, keď poznáte odpovede na tieto otázky:

1. **Kde je pravda o sklade?** V e-shope, v účtovníctve, alebo v pokladni na predajni? Každý údaj má mať jeden zdroj pravdy. Ak sklad vedie Pohoda, e-shop ho má od nej preberať, nie počítať po svojom.
2. **Ktorým smerom tečú údaje?** Objednávky väčšinou idú z e-shopu do účtovníctva, sklad a ceny opačne. Doplnok, ktorý zvláda len jeden smer, nechá druhú polovicu práce na vašich ľuďoch.
3. **Kedy sa má sklad odpísať?** WooCommerce sám znižuje sklad, keď je objednávka v stave „Processing“ alebo „On hold“, a pri zrušení ho vracia ([WooCommerce: stavy objednávok](https://woocommerce.com/document/managing-orders/order-statuses/)). Ak sklad odpisuje aj účtovníctvo pri faktúre, ten istý kus sa môže odpísať dvakrát.

## Štyri cesty, ako sa systémy rozprávajú

- **Hotový doplnok (konektor).** Najrýchlejší štart. Robí to, čo navrhol jeho autor, a nič viac.
- **API.** Jeden systém sa druhého priamo pýta alebo doňho údaje zapisuje. Dá sa postaviť presne na váš postup, ale niekto ho musí naprogramovať a udržiavať.
- **XML import a export.** Jeden systém vyexportuje súbor alebo XML feed, druhý ho načíta. Funguje spoľahlivo, ale beží v dávkach, nie hneď.
- **Webhooky.** Systém sám pošle správu, keď sa niečo zmení, napríklad keď príde objednávka. Sú rýchle, ale keď príjemca práve nefunguje, správa sa nemusí doručiť. Preto potrebujú poistku.

## WooCommerce

WooCommerce má REST API (verzia `wc/v3`). Prístup overíte dvojicou kľúčov (Consumer Key a Consumer Secret), ktorú vygenerujete v administrácii e-shopu. Cez API čítate objednávky a pri produkte zapisujete, či sa sklad sleduje a koľko kusov je na sklade (`manage_stock`, `stock_quantity`) ([WooCommerce REST API](https://woocommerce.github.io/woocommerce-rest-api-docs/)).

Webhooky posiela WooCommerce pri vytvorení, zmene alebo zmazaní objednávky či produktu a každý podpíše, aby ste vedeli overiť, že prišiel z vášho e-shopu. Jedno pravidlo si zapamätajte: po piatich neúspešných doručeniach za sebou WooCommerce webhook vypne a treba ho znova zapnúť ([WooCommerce REST API, webhooky](https://woocommerce.github.io/woocommerce-rest-api-docs/#webhooks)). Keď vaša strana na pár hodín vypadne, prepojenie potichu prestane fungovať, kým si to niekto nevšimne.

## Money S3

Money S3 dnes na Slovensku predáva [Seyfor](https://www.money.sk/). Na prepojenie s e-shopom ponúka dva moduly:

- **E-shop konektor** prenáša údaje vo formáte XML: zásoby zo skladu do e-shopu a objednávky späť. S doplnkovým modulom **S3 Automatic** naplánujete, kedy a ako často sa prenos spustí, napríklad sťahovanie objednávok alebo synchronizáciu stavu zásob ([Money S3: automatizácia](https://www.money.sk/automatizacia/)). Bez neho prenos spúšťa človek.
- **API** je platený rozširujúci modul. Čítanie z Money S3 prebieha v reálnom čase, zápis je asynchrónny: údaje sa najprv zaradia do fronty a odtiaľ sa postupne zapíšu ([Money S3: API](https://www.money.sk/navod/api-v-money-s3/)). Pre prepojenie to znamená, že faktúra sa v Money S3 neobjaví v tej istej sekunde a prepojenie musí overiť, či sa naozaj zapísala.

Hotové prepojenia:

- **Shoptet:** oficiálne prepojenie od Seyforu. Do Shoptetu posiela zásoby, stav zásob, predajné ceny, kategórie a zmenu stavu objednávok, zo Shoptetu preberá objednávky, faktúry alebo oboje. Potrebujete modul E-shop konektor, doplnok Money S3 by Seyfor v Shoptete a Money S3 od verzie 23.500. Automatický prenos vyžaduje S3 Automatic ([Money S3: prepojenie so Shoptetom](https://www.money.sk/navod/prepojenie-money-s3-s-shoptetom/)).
- **WooCommerce:** Seyfor na money.sk uvádza partnerské riešenie od firmy Integsys (Shopsync): import objednávok a faktúr do Money S3 a synchronizácia stavu skladu a cien. Aj ono potrebuje E-shop konektor ([Money S3: prepojenie s WooCommerce](https://www.money.sk/rozsirenie/prepojenie-woocommerce-a-money-s3-xml/)).

## Pohoda

Stormware uvádza tri spôsoby, ako napojiť e-shop na Pohodu ([Stormware: možnosti napojenia e-shopu](https://www.stormware.cz/podpora/faq/pohoda/193/Jake-jsou-moznosti-napojeni-internetoveho-obchodu-na-POHODU/?id=1160)):

- **Zabudované internetové obchodovanie** funguje s väčšinou e-shopov, no spúšťa ho len používateľ ručne. Pohoda takto do e-shopu posiela napríklad adresy, objednávky, členenie skladov, kategórie a zásoby a prijíma adresy, objednávky a zásoby ([Pohoda: internetové obchody](https://www.stormware.sk/prirucka-pohoda-online/Datova_komunikacia/Internetove_obchody/)).
- **XML cez priečinky.** Pohoda importuje a exportuje XML súbory z nastavených priečinkov a dá sa to zautomatizovať. Presun súborov medzi e-shopom a Pohodou však musí zariadiť iná aplikácia.
- **mServer** je HTTP server, ktorý prijíma XML a je súčasťou každej Pohody. Každé spustenie si vyhradí jednu inštanciu Pohody len pre seba a Stormware ho odporúča prevádzkovať len na serveri vo vnútornej sieti, nie na počítači s verejnou IP adresou ([Pohoda: mServer](https://www.stormware.sk/prirucka-pohoda-online/Datova_komunikacia/POHODA_mServer_/)). Ak je e-shop na internete a Pohoda v kancelárii, medzi nimi musí byť niečo, čo beží vo vašej sieti a správy odovzdáva.

Cez XML sa dajú prenášať objednávky, faktúry, zásoby aj adresár oboma smermi ([Pohoda XML](https://api.stormware.cz/pohoda/)). Stav zásoby je v XML schéme označený ako údaj len na export ([schéma zásob](https://www.stormware.cz/schema/version_2/stock.xsd)), takže ho e-shop z Pohody číta, ale nezapisuje.

Riešenia pre WooCommerce a Shoptet Stormware uvádza v katalógu partnerov POHODA plus a za správnosť ich popisu neručí ([POHODA plus: e-shopy](https://www.pohodaplus.sk/e-shopy/)). Shoptet má vlastný doplnok pre Pohodu, ale podľa pomocníka Shoptetu sa už nebude rozširovať o nové funkcie a komunikácia je len ručná. Pre nové prepojenia Shoptet odporúča doplnky Pohoda by Dominik Prajzler alebo Pohoda by ShopSync ([Shoptet: Pohoda](https://podpora.shoptet.cz/stormware-pohoda/)).

## SuperFaktúra

SuperFaktúra má REST API pre faktúry, náklady, klientov aj sklad vrátane skladových pohybov ([SuperFaktúra API](https://github.com/superfaktura/docs)). Podľa cenníka je API súčasťou Prémiového balíka ([SuperFaktúra: cenník](https://www.superfaktura.sk/cennik/)).

Pre WooCommerce existuje doplnok SuperFaktúra na wordpress.org. Od roku 2017 ho spravuje 2day.sk. Faktúry, zálohové faktúry a dobropisy vystavuje automaticky pri zmene stavu objednávky alebo ručne ([doplnok na wordpress.org](https://wordpress.org/plugins/woocommerce-superfaktura/)). Sklad funguje jedným smerom: keď sa SKU skladovej položky v SuperFaktúre zhoduje s katalógovým číslom produktu v e-shope a v nastavení doplnku pridáte do popisu značku `[SKU]`, faktúra položku odpíše zo skladu v SuperFaktúre. Na otázku, ako dostať stav skladu späť do WooCommerce, SuperFaktúra v diskusii k svojmu FAQ odpovedá, že si to treba doprogramovať cez API ([SuperFaktúra a WooCommerce: FAQ](https://www.superfaktura.sk/blog/superfaktura-a-woocommerce-faq/)).

Pre Shoptet má SuperFaktúra vlastný doplnok. Faktúru vystaví podľa stavu objednávky a spôsobu platby, ktoré si nastavíte ([SuperFaktúra: prepojenie so Shoptetom](https://pomoc.superfaktura.sk/prepojenie-shoptetu-so-superfakturou/)).

## Pokladňa Dotypos

Ak predávate aj v kamennej predajni, pravdu o sklade má často pokladňa. Dotypos (Dotykačka) má API. Prístup dostanete po registrácii aplikácie, Dotykačka vám vydá Client ID a Client Secret ([Dotypos API](https://docs.api.dotypos.com/getting-started/)). Webhookom oznámi nový skladový pohyb alebo zmenu produktu, objednávky či zákazníka ([Dotypos API: webhooky](https://docs.api.dotypos.com/others/webhook/)).

Dotykačka má aj oficiálny doplnok pre WooCommerce. Synchronizuje kategórie, produkty a skladové zásoby oboma smermi a vie synchronizovať aj ceny ([Dotykačka: WooCommerce](https://dotykacka.cz/woocommerce/)). Produkty páruje podľa SKU vo WooCommerce a EAN v Dotykačke a kódy musia byť na oboch stranách unikátne ([manuál: nastavenie synchronizácie](https://manual.dotykacka.cz/wc-nastaveni-synchronizace.html)).

Doplnok sa predáva cez český web Dotykačky a slovenský manuál odkazuje len na českú dokumentáciu. Keď sme robili prepojenie pre Gyron, obchodné oddelenie Dotykačky nám povedalo, že je dostupný len pre český trh. Ak ste na Slovensku, overte si dostupnosť skôr, než s ním začnete počítať. Jeho dokumentácia popisuje synchronizáciu produktov, kategórií, zásob a cien. Odpisovanie objednávok z e-shopu zo skladu pokladne v nej nenájdete.

## Kedy stačí hotový doplnok

- Údaje tečú jedným smerom, napríklad z objednávky vznikne faktúra.
- Vaše stavy objednávok a spôsob, ako odpisujete sklad, zodpovedajú tomu, s čím počíta doplnok.
- Kódy produktov sú na oboch stranách rovnaké, znak po znaku.

Doplnok je lacnejší a o jeho údržbu sa stará autor. Vyskúšajte ho najprv na kópii e-shopu, nie na ostrej prevádzke.

## Kedy sa oplatí prepojenie na mieru

- **Údaje tečú oboma smermi.** Objednávky do účtovníctva, sklad a ceny späť do e-shopu.
- **Sklad sa musí odpísať práve raz,** aj keď predávate cez e-shop aj pokladňu a aj keď niekto objednávku uloží znova.
- **Máte vlastné pravidlá.** Sklad sa odpisuje až v inom stave objednávky, kódy produktov sa líšia (`0484` a `484`) alebo sa varianty párujú inak.
- **Výpadok nesmie nič stratiť.** Keď jedna strana nefunguje, po jej obnovení sa zmeny musia doplniť.

Prepojenie na mieru stojí na začiatku viac, no robí presne to, čo váš postup potrebuje, a kód patrí vám.

## Kde sa prepojenia najčastejšie kazia

- **Sklad sa odpíše dvakrát.** E-shop zníži sklad pri objednávke a účtovníctvo ešte raz pri faktúre. Alebo sa objednávka uloží dvakrát a dvakrát sa aj odpíše.
- **Kódy, ktoré sa skoro zhodujú.** V jednom systéme `0484`, v druhom `484`. Bez pravidla na párovanie ostane produkt nespárovaný a jeho sklad sa nesynchronizuje.
- **Správy, ktoré prestanú chodiť.** WooCommerce webhook po piatich zlyhaniach vypne. Shoptet notifikáciu, ktorú príjemca nepotvrdí do 4 sekúnd, pošle najviac trikrát a potom ju označí ako neaktívnu ([Shoptet: webhooky](https://developers.shoptet.com/api/documentation/webhooks/)). Bez pravidelnej úplnej synchronizácie na to prídete až podľa sťažností zákazníkov.
- **Tlačidlo „synchronizovať“.** Keď prenos spúšťa človek, raz naň zabudne. Ak to váš systém dovolí, nastavte automatický prenos, v Money S3 napríklad modulom S3 Automatic.

## Príklad z praxe: Gyron, WooCommerce a Dotypos

Gyron predáva potreby pre chov hydiny, farmu a záhradu, v katalógu má 688 produktov. E-shop beží na WooCommerce, skutočný sklad a ceny viedla pokladňa Dotypos. Správca e-shopu prepisoval ceny a zľavy ručne a zamestnanci každú objednávku odpisovali zo skladu v pokladni, podľa odhadu obchodu najmenej 5 minút na objednávku. Za posledný štvrťrok prišlo 416 objednávok, teda zhruba 35 hodín len na odpisovanie.

Oficiálny doplnok Dotykačky pre slovenský trh dostupný nebol, preto sme postavili doplnok pre WordPress, ktorý prepája Dotypos a WooCommerce oboma smermi:

- **Z pokladne do e-shopu** idú sklad, dostupnosť, bežná a akciová cena a EAN kódy. Zmena príde cez webhooky do pár sekúnd a úplná synchronizácia každých 15 minút dobehne, čo by webhook vynechal.
- **Z e-shopu do pokladne:** keď objednávka dosiahne stav, ktorý si obchod zvolil, odpíše svoje položky zo skladu v Dotypose. Práve raz, aj keď sa objednávka uloží znova. Zrušená alebo refundovaná objednávka sklad vráti.
- **Párovanie** porovná SKU v e-shope s EAN alebo PLU kódom v pokladni. Veľké a malé písmená, oddeľovače ani úvodné nuly nerozhodujú, takže `0484` sa spojí s `484`. Keď zhoda nie je jednoznačná, plugin nehádá a dvojicu nechá na potvrdenie človekom.

Vývoj trval týždeň a testovanie dva dni. Odpisovanie objednávok dnes nerobí nikto. Podrobnosti sú v [prípadovej štúdii Gyron](/sk/pripadove-studie/gyron-prepojenie-dotypos-woocommerce/).

## Ako začať

1. Spíšte, ktoré údaje kam tečú a ktorý systém je pre ktorý údaj zdrojom pravdy.
2. Overte, či hotový doplnok pokryje všetky tri odpovede zo začiatku: smer, okamih odpisu skladu a párovanie produktov.
3. Ak nie, popíšte nám problém. Počas bezplatného 30-minútového hovoru vám povieme, ktorou cestou ísť. Pri prepojení na mieru dostanete plán a cenu ešte pred začiatkom prác. Viac o tom, ako prepájame systémy: [Prepojenie systémov](/sk/sluzby/prepojenie-systemov/).

## Zdroje

Dokumentácia výrobcov, overená 3. novembra 2026. Doplnky a cenníky sa menia, pred rozhodnutím si overte aktuálny stav.

- WooCommerce: [REST API a webhooky](https://woocommerce.github.io/woocommerce-rest-api-docs/), [stavy objednávok](https://woocommerce.com/document/managing-orders/order-statuses/)
- Money S3: [automatizácia a E-shop konektor](https://www.money.sk/automatizacia/), [API](https://www.money.sk/navod/api-v-money-s3/), [prepojenie so Shoptetom](https://www.money.sk/navod/prepojenie-money-s3-s-shoptetom/), [prepojenie s WooCommerce](https://www.money.sk/rozsirenie/prepojenie-woocommerce-a-money-s3-xml/)
- Pohoda: [možnosti napojenia e-shopu](https://www.stormware.cz/podpora/faq/pohoda/193/Jake-jsou-moznosti-napojeni-internetoveho-obchodu-na-POHODU/?id=1160), [internetové obchody](https://www.stormware.sk/prirucka-pohoda-online/Datova_komunikacia/Internetove_obchody/), [mServer](https://www.stormware.sk/prirucka-pohoda-online/Datova_komunikacia/POHODA_mServer_/), [XML agendy](https://api.stormware.cz/pohoda/), [schéma zásob](https://www.stormware.cz/schema/version_2/stock.xsd), [POHODA plus: e-shopy](https://www.pohodaplus.sk/e-shopy/)
- SuperFaktúra: [API](https://github.com/superfaktura/docs), [cenník](https://www.superfaktura.sk/cennik/), [doplnok pre WooCommerce](https://wordpress.org/plugins/woocommerce-superfaktura/), [FAQ k WooCommerce](https://www.superfaktura.sk/blog/superfaktura-a-woocommerce-faq/), [prepojenie so Shoptetom](https://pomoc.superfaktura.sk/prepojenie-shoptetu-so-superfakturou/)
- Shoptet: [webhooky](https://developers.shoptet.com/api/documentation/webhooks/), [Pohoda od Shoptetu](https://podpora.shoptet.cz/stormware-pohoda/)
- Dotypos: [API](https://docs.api.dotypos.com/getting-started/), [webhooky](https://docs.api.dotypos.com/others/webhook/), [doplnok pre WooCommerce](https://dotykacka.cz/woocommerce/), [nastavenie synchronizácie](https://manual.dotykacka.cz/wc-nastaveni-synchronizace.html), [slovenský manuál](https://manual.dotykacka.sk/woocommerce.html)
