---
title: 'Čo musí vedieť MVP za 2 týždne a čo môže počkať'
description: 'Prvá verzia produktu za 2 týždne funguje, keď je pevný čas a prispôsobí sa rozsah. Ako vybrať jednu cestu používateľa, čo počká a čo príde potom.'
lang: sk
translationKey: mvp-in-2-weeks
service: platforma
pubDate: 2026-11-04
draft: false
---

Ponuka na nový produkt často znie: pol roka a statisíce. A pritom ešte neviete, či ho zákazníci chcú. Ak nie, dozviete sa to, až keď sú peniaze minuté. Prvá verzia za 2 týždne nie je trik. Je to iné poradie otázok.

Článok je pre zakladateľa alebo majiteľa firmy, ktorý zvažuje, či dať postaviť prvú verziu produktu alebo interného nástroja. Ukážeme, čo musí vedieť, čo počká, ako zistíte, či funguje, a čo príde po nej. Na konci je kontrolný zoznam, podľa ktorého si rozsah prvej verzie vymedzíte sami.

## Pevný čas, pružný rozsah

Klasický projekt začne rozsahom a dopočíta čas. Každá funkcia, ktorá padne na úvodnom stretnutí, skončí v zadaní a termín sa s ňou predĺži. Pri MVP to otočíme: čas je pevný, 2 týždne, a rozsah sa mu prispôsobí. Otázka teda neznie „koľko to bude trvať“, ale „čo musí prvá verzia vedieť, aby ste ju mohli ukázať zákazníkom“.

Pevný termín vás prinúti hneď na začiatku rozhodnúť, čo musí fungovať ako prvé. A obmedzí riziko. Ak sa nápad neosvedčí, prišli ste o 2 týždne, nie o pol roka.

## Čo do prvej verzie patrí

### Jedna cesta používateľa od začiatku po koniec

Nie desať polovičných obrazoviek, ale jedna cesta, ktorú skutočný človek prejde od prvého kliknutia po výsledok. V e-shope je to objednávka od výberu po potvrdenie. V rezervačnom systéme výber termínu a potvrdenie. V klientskom portáli nájdenie dokumentu a jeho stiahnutie.

Ktorú cestu vybrať, napovedia tri otázky:

- **Kde dnes odchádzajú peniaze alebo čas?** Ako prvú sa oplatí postaviť cestu, ktorá prináša tržby alebo zaberá najviac hodín.
- **Kto po nej ide?** Jeden typ používateľa. Zákazník a váš zamestnanec sú dve rôzne cesty a v prvej verzii zvyčajne stačí, keď je softvérom len jedna z nich. Druhú zatiaľ zvládne človek s e-mailovou schránkou.
- **Aký najmenší výsledok sa ráta?** Objednávka, ktorú zákazník naozaj odošle. Rezervácia, na ktorú naozaj príde. Nie registrácia ani „páči sa mi“.

Ak váhate medzi dvoma cestami, zoberte tú, pri ktorej výsledok zmeriate skôr.

### Dáta, ktoré musia byť skutočné

Ukážka s vymyslenými produktmi a cenami vám povie, ako vyzerá obrazovka. Nepovie, či ju zákazníci budú používať. Skutočné dáta sú tie, bez ktorých test nedáva zmysel:

- **Váš skutočný katalóg, ceny alebo služby,** aj keď sa raz naimportujú z tabuľky a zatiaľ sa nesynchronizujú.
- **Skutočné účty,** ak má zákazník vidieť svoje objednávky, ceny alebo dokumenty. Vtedy patrí do prvej verzie aj prihlásenie.
- **Skutočné správy.** Potvrdenie príde zákazníkovi do e-mailu a objednávka človeku, ktorý ju vybavuje.

Skutočná zatiaľ nemusí byť automatizácia okolo. Ak sa ceny menia raz za mesiac, prvé týždne ich môže niekto upraviť ručne.

### Spôsob, ako zistiť, či to funguje

Ešte pred vývojom si povedzte, aký výsledok budete považovať za úspech. Inak budete prvú verziu hodnotiť podľa pocitu a ten býva dobrý najmä u toho, kto nápad presadil. Veľkú analytiku nepotrebujete, stačia tri veci:

- **Kto cestu začal a kto ju dokončil.**
- **Kde skončili.** Krok, na ktorom ľudia odpadajú, býva najcennejšia informácia z celého testu.
- **Čo hovoria.** Krátky hovor s niekoľkými používateľmi vám povie, prečo skončili. To z čísel nevyčítate.

## Čo môže počkať

- **Administrácia, ktorú prvé týždne zvládne človek ručne.** Ak sa niečo deje párkrát za deň, človek vyjde lacnejšie ako obrazovka.
- **Druhý jazyk, exporty, pokročilé filtre.** Pridajte ich, keď si o ne povedia používatelia, nie preto, že ich má konkurencia.
- **Prepojenia, ktoré stačí spustiť raz denne.** Objednávky do účtovníctva môže chvíľu prepisovať človek. Prepojenie príde, keď viete, že produkt ostáva.
- **Optimalizácia pre tisíce používateľov, kým ich nemáte desať.**
- **Každý okrajový prípad.** Nezvyčajné objednávky môžu zatiaľ chodiť e-mailom. Zapisujte si ich, ukážu vám, čo stavať ďalej.

Bezpečnosť a dáta, ktoré zbierate, nepočkajú. Prihlásenie, oprávnenia a prácu s osobnými údajmi robíme poriadne od prvého dňa, aj v prvej verzii.

## Ako by to mohlo vyzerať: objednávkový portál pre firemných zákazníkov

Toto je ilustračný príklad, nie príbeh konkrétneho klienta. Predstavte si veľkoobchod, ktorého firemní zákazníci objednávajú telefonicky, e-mailom a cez tabuľky, ktoré posielajú v prílohe. Zamestnanci každú objednávku prepíšu do interného systému a každý zákazník má vlastný cenník.

**Jedna cesta.** Prihlásený zákazník nájde produkt, vidí svoju cenu, odošle objednávku a dostane potvrdenie. U vás objednávka príde na jedno miesto, kde ju skontroluje človek.

**Skutočné dáta.** Katalóg produktov a cenníky zákazníkov, naimportované z toho, čo veľkoobchod už má. Účty pre menšiu skupinu stálych zákazníkov, ktorí súhlasili, že portál vyskúšajú.

**Čo počká.** Odoslanie objednávky do účtovníctva (prvé týždne ju prepíše zamestnanec), platba online, viac doručovacích adries na zákazníka, mobilná aplikácia.

**Ako to zmeriate.** Koľko pozvaných zákazníkov poslalo cez portál aspoň jednu objednávku, koľkí aj tak zavolali a koľko objednávok z portálu musel niekto opraviť.

Po 2 týždňoch má veľkoobchod portál, ktorý používajú skutoční zákazníci, a odpoveď na otázku, na ktorej záleží: budú takto objednávať? Všetko ostatné je rozhodnutie na ďalšie kolo.

## Čo príde po 2 týždňoch

Prvou verziou sa projekt nekončí, je to prvé meranie. Potom sa pozriete, čo sa stalo, a pri každej časti rozhodnete: nechať, zmeniť, alebo vyhodiť.

- **Nechať** to, čo zákazníci použili bez pomoci.
- **Zmeniť** krok, na ktorom skončili alebo kvôli ktorému vám volali.
- **Vyhodiť** to, na čo nikto nesiahol, aj keď to na úvodnom stretnutí vyzeralo dôležito.

Potom nasledujú krátke kolá. Každé pridá to, o čo používatelia žiadali najviac, a vopred viete, čo v ňom bude a kedy skončí. V systéme, ktorý poznáme, dodáme väčšinu nových funkcií do 2 dní. Priebeh sledujete v Kumibe, našom klientskom systéme.

Niekedy je úprimná odpoveď po 2 týždňoch taká, že zákazníci produkt v tejto podobe nechcú. Aj to je výsledok, a oveľa lacnejší ako po pol roku.

## Keď sa to nezmestí

Dva týždne stačia na jednu cestu so skutočnými dátami. Nestačia, keď:

- **Už samotná cesta je veľká,** napríklad potrebuje niekoľko prepojení, ktoré musia fungovať od prvého dňa.
- **Produkt potrebuje certifikáciu alebo schválenie** skôr, než ho smie použiť prvý zákazník.
- **Chýbajú vstupy.** Nikto nevie povedať, ako proces funguje, dáta ešte neexistujú alebo človek, ktorý rozhoduje, počas tých 2 týždňov nemá čas.

Ak by aj to najnutnejšie zabralo viac ako 2 týždne, povieme to pred začiatkom, nie na konci. Väčší celok rozdelíme na kolá a termín každého dostanete vopred.

## Kontrolný zoznam pre prvú verziu

- Jednou vetou opíšem jednu cestu: kto, čo robí a aký je výsledok.
- Viem, ktorý používateľ po nej pôjde a ako sa dostanem k prvým z nich.
- Viem, ktoré dáta musia byť skutočné a kde sú dnes.
- Mám zapísané, aký výsledok je úspech a ako ho uvidím.
- Pri všetkom ostatnom viem, kto to prvé týždne vybaví ručne.
- Bezpečnosť, prihlásenie a osobné údaje sú vyriešené poriadne, nie odložené.
- Niekto, kto rozhoduje, má počas 2 týždňov čas na otázky.

Ak zatiaľ neplatí prvý bod, začnite ním.

## Ako začať

1. Spíšte jednu cestu a výsledok, ktorý budete považovať za úspech.
2. Prejdite kontrolný zoznam a poznačte si body, ktoré zatiaľ neplatia.
3. Popíšte nám svoj nápad. Počas bezplatného 30-minútového hovoru vám povieme, či sa zmestí do 2 týždňov. Po krátkej analýze dostanete plán a cenu ešte pred začiatkom prác. Viac o tom, ako staviame prvé verzie a interné nástroje: [Softvér na mieru](/sk/sluzby/softver-na-mieru/).
