---
title: 'Potrebujeme na údržbu nášho PHP systému vlastného programátora, alebo nám stačí externá správa?'
description: 'Rozhodnite podľa skutočných úloh, či na údržbu PHP systému stačí externá správa alebo potrebujete programátora priamo v tíme.'
lang: sk
translationKey: php-developer-or-maintenance
service: podpora
pubDate: 2026-12-11
draft: true
---

Ak váš PHP systém beží a potrebujete riešiť chyby a zadávať menšie zmeny, môže vám stačiť externá správa. Ak má programátor denne s produktovým tímom rozhodovať, čo sa má zmeniť a v akom poradí, vyhraďte mu kapacitu priamo v tíme. Rozhoduje práca, ktorú potrebujete pokryť, nie forma zmluvy.

## Kedy stačí externá správa?

Predstavte si modelovú administráciu e-shopu v PHP. Občas treba opraviť export objednávok, inokedy doplniť stĺpec do prehľadu. Viete napísať, ktoré objednávky majú byť v exporte alebo čo má nový stĺpec zobrazovať. Keď dodávateľ úlohu dokončí, viete výsledok skontrolovať bez toho, aby ste s ním priebežne menili zadanie.

Aj zriedkavá chyba môže zastaviť expedíciu. Dohodnite si preto, čo je kritická chyba, v akých hodinách platí podpora a čo je lehota na reakciu a čo lehota na opravu. Reakcia znamená, že dodávateľ hlásenie prevzal a začal ho riešiť. Prevádzka tým ešte nemusí byť obnovená.

## Kedy potrebujete vývojára priamo v tíme?

V druhom modelovom režime na tej istej administrácii denne meníte pravidlá expedície a rozhranie pre sklad. Keď sklad vyskúša zmenu, zistí, že objednávky rozdelené do viacerých zásielok potrebujú vlastný postup. Produktový tím s vývojárom rozhodne, či ho vyriešia hneď alebo najprv upravia obrazovku pre sklad. Vývojár tu nepreberá len hotové zadania. Pomáha ich upresniť a meniť poradie práce, keď sa ukáže niečo nové.

| Čo porovnať | Externá správa | Vývojár v produktovom tíme |
| --- | --- | --- |
| Typická práca | Opraviť export, doplniť stĺpec. | Priebežne meniť pravidlá expedície a rozhranie. |
| Ako vzniká zadanie | Zadáte samostatnú úlohu a poviete, ako overíte výsledok. | Zadanie a poradie prác sa menia podľa spätnej väzby. |
| Čo si dohodnete | Rozsah správy a podmienky reakcie a opravy. | Vyhradenú kapacitu a účasť na rozhodnutiach tímu. |

Vývojár v tíme nemusí byť zamestnanec. Jednou z možností je B2B spolupráca s Matejom Černým ako externým členom tímu na faktúru cez Cerny Systems s.r.o. Pri takomto režime si dohodnete kapacitu na vývoj, nie lehoty prevádzkovej podpory. Ak režimy spojíte, určte, kto prijíma hlásenia, kto nasadzuje opravy a kto rozhodne, či má chyba prednosť pred plánovaným vývojom.

## Checklist pred rozhodnutím

Skôr než otvoríte alebo obsadíte pozíciu, prejdite si nedávne požiadavky aj tie, ktoré už máte v pláne:

- **Samostatnosť zadania:** Vieme opísať výsledok a overiť ho bez priebežného rozhodovania s vývojárom?
- **Plán vývoja:** Sú to oddelené úlohy, alebo na seba zmeny nadväzujú a potrebujú súvislý vývoj?
- **Denné rozhodnutia:** Pri ktorých úlohách má vývojár pomáhať rozhodovať, čo urobiť a čo odložiť?
- **Dopad čakania:** Stojí expedícia, alebo len počká menej dôležitá úprava? Aký čas reakcie a opravy potrebujeme?
- **Zodpovednosť za opravy:** Kto prevezme hlásenie a kto zodpovedá za nasadenie opravy, aj keď tím pracuje na novej funkcii?

Nehľadajte hranicu v počte úloh. Ak vás trápi najmä to, že chyby nemá kto prevziať, riešte zodpovednosť za prevádzku. Ak vývoj stojí, kým sa s vývojárom dohodnete na ďalšom kroku, riešte jeho kapacitu v tíme.

## Ako funguje externá správa v Kurogane?

1. **Audit.** Ak systém nepoznáme, začneme [auditom systému](/sk/sluzby/audit-systemov/). Prejdeme kód, infraštruktúru a prístupy, kým sa dohodneme na lehotách.
2. **Prevzatie do správy.** Pri [prevzatí softvéru](/sk/sluzby/prevzatie-softveru/) si odovzdáme kód, prístupy a postup nasadzovania. Dohodneme rozsah podpory a podmienky služby (SLA).
3. **Požiadavky v Kumibe.** V klientskom systéme zadáte chybu alebo zmenu a vidíte, čo je nové, na čom sa pracuje a čo je už nasadené.

Pri [správe a podpore softvéru](/sk/sluzby/sprava-a-podpora/) opravujeme kritické chyby v produkcii do pár hodín podľa dohodnutého SLA. Pri systémoch, ktoré poznáme a máme v správe, dodávame väčšinu nových funkcií do dvoch dní. Väčšiu funkciu, napríklad nové rozhranie pre sklad, rozdelíme: do dvoch dní dodáme prvú použiteľnú časť, nie celé rozhranie. Na neznámy systém, ktorý sme ešte neprevzali, sa tieto lehoty nevzťahujú.
