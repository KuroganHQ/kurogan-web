# Kurogan web: design

Source of truth for copy and promises: the brief (`Kurogan - web brief.md` in the vault). This file holds
the brief summary, the concept and the system so later passes stay consistent.

## Brief

- **Subject:** Kurogan, a brand of Cerny Systems s.r.o. Fixes, connects and builds business systems for
  SMEs in SK, CZ and DACH. Senior-only, AI agent on watch, client system Kumiba.
- **Audience:** owners and ops/IT leads of small and mid-size companies burned by slow vendors.
- **Job:** get a problem described ("Popíšte nám problém") or a 30 min call booked.
- **Differentiator:** concrete, conditioned time promises (30 min response 24/7, critical fix within hours,
  most features in 2 days, first usable product in 2 weeks) and the client seeing status in Kumiba.
- **Language:** EN primary at `/` (`x-default`), SK at `/sk/`, hreflang pairs.
- **Constraints:** no AI clichés, AI not in the hero, every promise shown with its condition, missing facts
  as visible placeholders, case studies and blog as content collections from day one.

## Concepts

| | Idea | Anchor | Signature | O / F / Fe / P |
|---|---|---|---|---|
| A. Material + promise | **The steel rule.** Kurogan sells time, so the site is measured on a machinist's steel rule engraved in black iron: a real log-scale time axis from *now* to 2 weeks, with each promise punched into it like a metal stamp. | the four promises from the brief + *kurogane* = black iron, metal stamping | the hero rule: graduations draw, the four promises are struck in like hammer blows, the *now* mark ticks live and the 30 min deadline is computed from the visitor's clock; each mark opens its condition | 4 / 5 / 5 / 2 |
| B. Material | **Hamon.** Every section is a blade: a dark spine and a bright edge split by a hamon line that is quenched in as you scroll. | Japanese sword hardening | the hamon line draws across section edges | 4 / 2 / 3 / 3 |
| C. Culture | **Mei.** A smith signs and dates every blade on the tang: every delivery is signed and dated, case studies are inscriptions. | the smith's signature on the nakago | vertical inscriptions on work | 4 / 3 / 4 / 3 |

**Pick A.** It is the only concept where the strongest sales fact (the numbers) *is* the visual system, and it
cannot move to Sudolabs or GoodRequest: they have no such promises. Stolen from C for the footer: the
mandatory legal block is set as the smith's *mei*, a vertical inscription of who made it.

## Concept card

```
Idea:        Kurogan's promises are times, so the site is a steel rule engraved in black iron: every promise is punched onto a real time scale.
Metaphor:    the metal workshop: steel rules, letter punches, an anvil. Precise, cold, struck once and right.
Signature:   hero steel rule (log time axis now → 2 weeks). Graduations draw, the four promises are struck in sequence,
             the now-mark ticks live, the 30 min deadline is computed from the visitor's clock, each mark opens its condition.
             Desktop horizontal, phone vertical. Recipe: own driver module `src/motion/clock.ts`.
Emotion:     "these people measure". Calm, heavy, exact. No glow, no hype.
Motion verb: strike: a short accelerating fall, a hard landing with a 1 to 2 % recoil, then stillness.
Screenshot:  the black hero with "Chyba ráno, oprava poobede." over the engraved rule with four stamped promises.
```

## Art direction system

### Palette: direction A "Dielňa" (chosen 2026-10-25)

Light mode is the default; dark mode follows the system setting and a header toggle (stored in localStorage).

| Role | Name | Light | Dark |
|---|---|---|---|
| base ground | podklad / grafit | `#F2F1ED` | `#2A2B2E` |
| base ink | atrament / podklad | `#111213` | `#F2F1ED` |
| base muted | sivá | `#55575B` | `#B4B5B2` |
| alt section | sekcia / sivá | `#E3E2DD` | `#55575B` |
| deep block | atrament | `#111213` | `#111213` |
| accent | žeravá (red-hot iron) | `#E4572E` | `#E4572E` |

- Sections declare `data-tone="base|alt|deep"`; each tone sets `--ground/--ink/--muted/--hot/--hot-lg` and the button vars.
- `#E4572E` is a fill and large-type colour only (3.3:1 on podklad). Small accent text uses `--hot`
  (`#B8401C` light, `#FF8A5E` dark), checked AA.
- Primary button: atrament on light tones, žeravá on dark tones; the hover flood is the other one.

### Logo

Forged K (a bar and a wing split by a chisel cut) with ruler graduations cut into the stem and one
"now" graduation in žeravá, about 1.45x the cap height, followed by UROGAN in Archivo Wide 800 on the
same baseline: it reads KUROGAN. `src/components/Mark.astro` + `Logo.astro`. Favicon and anything under
~24 px use the clean forged K without graduations (`public/favicon.svg`).

### Type

One family, **Archivo** variable (Google, OFL, latin-ext for Slovak), width axis 62 to 125 used as the voice:
- display: `font-stretch: 112%`, 800, tracking −0.045em, leading 0.9 (billet hammered flat)
- stamps / numerals: `font-stretch: 125%`, 800, tabular figures, tracking −0.02em
- text: `font-stretch: 100%`, 400/500, 17 to 18 px, leading 1.55
- UI / labels: `font-stretch: 100%`, 500, 13 to 14 px, +0.02em, never mono

Scale: mega `clamp(3.25rem, 1rem + 9.6vw, 10rem)`, xl `clamp(2.25rem, 1.2rem + 4vw, 5rem)`,
l `clamp(1.6rem, 1.2rem + 1.6vw, 2.6rem)`, m `clamp(1.15rem, 1.05rem + .45vw, 1.45rem)`.

### Grid & rhythm

12 columns, fluid gutter = outer margin. Three hang lines on desktop: col 1, col 5, col 9. Section labels hang
on col 1, body copy on col 5, actions on col 9. Phones: 4 columns, one hang line. Rhythm moods: tight
(hero → rule), normal, airy (statement), full viewport (hero).

### Shape

Radius 0 everywhere: forged, cut, square. Hairlines only where they are graduations or rules of a table.

### Motion language

- eases: `ease.out = expo.out` (reveals), `ease.inOut = expo.inOut` (curtain lift), `strike` =
  `power4.in` fall + a 0.12 s `back.out(3)` landing. Small things 0.25 to 0.45 s, display lines 0.9 s,
  curtain 0.45 s down, 0.7 s up.
- reveals: display lines rise in masks (`data-split="lines"`) only on headings; body copy never animates.
- micro-interactions (one per role):
  - primary buttons: fill floods from the pointer side (inverted plate), arrow travels 4 px
  - nav: a struck underline draws from the left; current page keeps it
  - rows (pain points, services, studies, posts): a graduation tick grows from the left edge and the title
    slides 0.5 rem right (measured)
  - utility links: underline/colour only
- page transition: the hammer face. An iron panel with a žeravá leading edge falls from the top
  (`power4.in`, 0.45 s), carrying the destination title, then lifts off down (0.7 s).
- idle: the hero rule's *now* mark is the real clock: the second hand sweeps the first graduation and the
  computed deadline updates every minute. Off screen it stops, under reduced motion it holds still (text
  still updates once a minute).
- no loader (a services landing page has nothing to load), no WebGL.

### Composition plan (desktop / phone)

```
HERO (poster + data, iron, 100svh)
 [■K KUROGAN]                         Služby  Ako pracujeme  Štúdie  Blog   EN  [Popíšte nám problém]
 Chyba ráno,
 oprava poobede.                                     (mega, col 1-12)
 sub paragraph (col 1-7)                 CTA pair + footnote (col 9-12)
 ├──┬──┬──┬─────┬────┬──┬─────┬──────┬───┬──────┬────┤  steel rule, log scale now → 2 w
 teraz 30 min   1 h  pár hodín  1 deň 2 dni  1 týždeň 2 týždne
 [stamp] [stamp] [stamp] [stamp]  + condition caption (live)
 phone: headline 3 lines, rule turns vertical on the left, stamps to the right

PAIN (index list, steel)
 col1: "Poznáte to?"        col5-12: rows  bold claim | consequence; closing line large at col 5

KUMIBA (asymmetric pair, iron)
 col1-7 screenshot placeholder frame (16:10, corner graduations)   col9-12 heading, 3 points, status chain

SERVICES (spec sheet, steel)
 heading col1-4 sticky; col5-12 eight rows: name (l) | situácia | čo urobíme | čo dostanete

WHY FAST (statement + list, iron)
 col1-8 big statement line; col5-12 seven reasons in 2 columns

START (sequence, steel)
 4 punched numerals on a rule, one step per 3 columns; phone: vertical

WE DON'T (statement, steel)
 three lines at t-l: struck-through "won't" in muted, the "will" in ink

[REFERENCES only at ≥2 published studies]

FAQ (two column, steel)  col1-4 heading, col5-12 details/summary

FINALE + FOOTER (iron)
 "Čo vás dnes brzdí?" mega; form col5-12; Cal.com placeholder; footer with vertical mei legal block
```

### Genericness test

- A generic model would land on near-black + glowing gradient + "AI agents" hero. Changed: no gradients, no
  glow, AI absent from the hero, light steel sections carry most of the reading.
- It would make the number band four equal stat cards. Changed: the numbers live on one real log-scale
  rule, positioned by their actual duration.
- It would use Inter + mono labels. Changed: one variable family where width is the voice, no mono.
- It would number the pain points 01 to 09. Changed: only the onboarding steps (a real sequence) are numbered.

## Decisions

- Idle motion: only the hero rule's clock. The rest of the page is still at rest on purpose: a services site
  that fidgets reads as an AI agency.
- Drafts (`draft: true`) are built only with `SHOW_DRAFTS=true` (preview), never in production, and render a
  "template sample" banner.
