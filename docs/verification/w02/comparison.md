# Prototype Comparison — W02

Three browser-rendered directions, same shared simulation layer (`src/prototypes/shared/model.ts`),
same five scenes, same control semantics. Routes: `/prototypes/notebook/`, `/prototypes/museum/`,
`/prototypes/playground/`; dev-only index at `/prototypes/`.

## Scene matrix

| Scene | A · Notebook | B · Museum | C · Playground |
|---|---|---|---|
| Opening: stopped watch | Plate 01, dial 10:08, "Open the back" reveals movement schematic | Room 01, hero dial, closed case-back with six screws, "Open the case" + colour key | Scene 01, "Why doesn't the watch just go?", "Show me inside" |
| Wind the spring | Plate 02, barrel + blue spiral + drag crown + 8% steps | Room 02, barrel + amber spiral + drag crown + 8% steps | Scene 02 on blue field, chunky drum + "Wind!" |
| Gear ratio | Plate 03, select 10/20/40, default driven 40; margin note gives 4,400:1 | Room 03, segmented 10/20/40, default 20; three stat columns | Scene 03, chips 10/20/40, default 40; coloured counter cards |
| Escapement | Plate 04, "A catch that says 'not yet'", run / step / reset, two toggles | Room 04 dark band, same controls as exhibit controls | Scene 04 red field, "One beat", same controls as chunky buttons |
| Continuation | Plate 05 ledger of three unbuilt chapters, explicit end marker | Room 05 "The exhibit continues when the watch runs again", explicit marker | Scene 05 "That's not the whole watch", coloured planned cards, explicit marker |

## Scorecard (W02 priority weights)

Weights from the work package: educational effectiveness 30%, meaningful interactivity 25%,
visual design/art direction 25%, natural writing 10%, accessibility and performance 5%, detailed
mechanical fidelity 5%.

| Criterion | Weight | A · Notebook | B · Museum | C · Playground |
|---|---|---|---|---|
| Educational effectiveness | 30% | 9 — strongest narrative scaffolding: rail, plate numbers, margin notes | 9 — clearest structure for a classroom: rooms, colour key, stat labels | 8 — very immediate, but less room for extended explanation |
| Meaningful interactivity | 25% | 8 — all shared experiments work; crown drag is discoverable via hint | 8 — same experiments, segmented gear control is the clearest | 9 — loudest affordances, biggest touch targets and counters |
| Visual design / art direction | 25% | 9 — most distinctive and coherent identity | 8 — clean, functional, institutional | 8 — engaging, more generic toy-box vocabulary |
| Natural writing | 10% | 8 — warm, precise, with good margin notes | 8 — corrected to plain caption style | 8 — energetic, short, occasionally terse |
| Accessibility / performance | 5% | 8 — semantic headings, labelled controls, keyboard winding; warm-paper secondary text contrast is the weakest link | 8 — high contrast, large targets; dark room is the only low-contrast area to watch | 8 — large text and targets; saturated fields raise contrast risk in secondary text |
| Detailed mechanical fidelity | 5% | 7 — schematic, simplified as disclosed | 7 — same | 7 — same |

All three share the same simulation layer, so mechanical fidelity scores are equal by design.
Scores are qualitative and not averaged to decimals.

## Ranking

1. **A · Notebook** — the strongest overall art direction and editorial voice for the stated
   audience: a notebook invites investigation rather than visits. Its one real weakness
   (discoverability of the crown drag) is a single affordance fix, not a structural problem.
2. **B · Museum** — the easiest to understand at a glance and the best classroom choice; slightly
   less character, more institutional.
3. **C · Playground** — the best first thirty seconds, but the most tiring over eight chapters
   and the least suited to long-form explanation.

## Recommendation

**Adopt Direction A — the Watchmaker's Notebook — as the design direction**, borrowing two
elements from B: the explicit role-colour key and the dark escapement panel for Chapter 5. The
two borrowings are additive and already proven in this work package.

This is a recommendation only. `DESIGN.md` remains provisional until the project owner confirms
the direction.

## Measures recorded for all three

- Zero horizontal overflow at 1920, 1440, 1280, 768 and 390 px (live DOM measurement).
- Shared model: single nominal summary (4,400:1 barrel→escape, 12°/beat, 30 beats per escape-wheel
  revolution, 5 beats/s), no fabricated geometry or physical constants.
- Each direction has two documented refinement cycles in
  `docs/design/direction-{a,b,c}-*.md`.
