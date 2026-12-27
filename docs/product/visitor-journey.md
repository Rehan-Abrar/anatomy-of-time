# Visitor Journey

Primary input: `docs/research/horology/10-interaction-storyboard.md`. This refines it into the
provisional eight-chapter journey. Detailed contracts are in `chapter-specifications.md` and
`interaction-specifications.md`.

## Estimated engagement

Default path: **550 s ≈ 9 min 10 s** (research estimate, not measured engagement). Includes
optional technical details, targeting 10–15 minutes of meaningful exploration. Validate with
observed usability sessions, never pad with copy.

## Narrative frame

A repair/investigation narrative: the visitor meets a stopped watch and progressively discovers
how it works until it ticks. Not a store, dashboard or article. Do not clone Ciechanowski's
benchmark; the story is investigation and repair.

## Journey table

| # | Chapter | Central discovery | Default interaction | Est. time |
|---|---|---|---|---:|
| 01 | A stopped watch | The machine under the dial has no battery; energy alone isn't enough to keep time. | Turn crown / inspect; reveal movement; try winding. | 35 s |
| 02 | Wind it up | Power can be stored in a spring and released — too fast if uncontrolled. | Wind cutaway barrel; release separate uncontrolled spring; inspect click. | 75 s |
| 03 | Make tiny turns bigger | Gears change rotation speed and direction; connected pairs multiply the change. | Turn a 40:10 pair, count dots; reveal the real train. | 65 s |
| 04 | The gate | The train advances in controlled steps, not free spin. | Step through lock → unlock → push → catch; compare unlocked wheel. | 90 s |
| 05 | Find the rhythm | Balance + hairspring set a repeatable rhythm. | Stiffness and rim-weight controls; compare beat counts. | 80 s |
| 06 | Keep it going | The rhythm controls release and receives energy in return. | Turn impulse off/on; watch decay and restart. | 65 s |
| 07 | Fix the watch | Energy and accuracy are different problems. | Diagnose an energy fault and a rate fault; restore operation. | 95 s |
| 08 | It ticks | A regular rhythm becomes readable time. | Free explore, trace power, slow a tick, compare to reference. | 45 s |
| | **Total** | | | **550 s** |

## Progression and state rules

- Progress is shown with a light, visible cue (not excessive badges). Chapters are skippable and
  revisitable without losing main movement state.
- First interaction must be visible on the first screen of chapter 01.
- Each chapter has: a short mystery/task with the real object visible → optional prediction →
  direct manipulation → immediate visible consequence → one-sentence takeaway → optional
  "How it works" detail.
- Sandbox experiments (chapters 02 uncontrolled spring, 03 toy gears, 04 unlocked wheel, 05
  oscillator sandbox, 07 repairs) have independent state and clear reset; they never mutate the
  main watch except through explicit, labelled steps.
- The main watch must be running at the end of chapter 06/07 and the final state persists into
  free exploration.

## Discovery beats

1. Stopped watch, no battery → mystery.
2. Stored energy wants out fast → need for control.
3. Gears transform speed/direction → transmission is not timing.
4. A catch gates the wheel → control = steps.
5. A swinging wheel + spring has a rhythm → oscillator sets frequency.
6. Rhythm gates power; the catch pushes the swing back → mutual feedback.
7. Missing energy vs wrong rhythm are different fixes.
8. Everything together tells time in seconds → minutes → hours.

## Handoff to W02/W03/W05

- W02 art direction uses chapters 01, 04 and 08 as prototype anchors (winding, escapement, final
  movement).
- W03 implements the simulation behind chapter 04 (escapement) and the full-model state used by
  chapter 08.
- W06 builds chapters 02–06 interactions; W07 builds chapter 07 (workshop) and the final
  choreography.
