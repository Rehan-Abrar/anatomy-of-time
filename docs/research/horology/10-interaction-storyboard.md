# Website learning journey (13–18)

## Design intent

A watchmaker's notebook and science museum, not a store or dashboard. Lead with a real object and its mystery. Minimal chrome, readable editorial type, generous space, mechanically meaningful diagrams and a consistent colour key. Do not make seven visually identical slider cards. Design must be distinct from Ciechanowski's benchmark [S10]. The narrative is repair/investigation, not a copy of his article.

| Scene | Default action | Discovery | Approx. time |
|---|---|---|---:|
| 1. A watch that stopped | Turn the crown or inspect stopped hands; discover the machine beneath | Energy alone isn't enough to keep time | 35 s |
| 2. Wind it up | Wind a cutaway barrel, release a separate uncontrolled spring, inspect click | Power can be stored and released | 75 s |
| 3. Make tiny turns bigger | Manipulate matched gear sizes, count coloured dots, reveal connected train | Gears change rotation speed and direction | 65 s |
| 4. The gate | Step through catch release in a magnified escapement; compare unlocked sandbox | The gear train advances in controlled steps | 90 s |
| 5. Find the rhythm | Play with stiffness or move rim weights, compare beat counts | Balance + hairspring set frequency | 80 s |
| 6. Keep it going | Connect oscillator and escapement, turn impulse off then back on | Rhythm controls release and receives energy | 65 s |
| 7. Fix the watch | Diagnose one energy fault and one rate fault, restore operation | Energy and accuracy are different problems | 95 s |
| 8. It ticks | Explore working movement, trace power, compare hands and beat count | A regular rhythm becomes readable time | 45 s |

Estimated total: 550 s = 9 min 10 s. Not a measured engagement duration. Optional technical details can extend the experience. The default route must work without reading them. Avoid gating every chapter behind quizzes.

## Interaction acceptance by scene

1. Object responds within the first screen. Stopped state is visibly meaningful, not a splash animation. Use a clear reset and explain the virtual nature of repairs.
2. User can wind with drag or button and see spring/energy change. Reverse winding does not discharge main barrel. Separate sandbox explains uncontrolled release.
3. Rotation dots and matching teeth make 40:10 observable. Allow a keyboard-accessible ratio selector. The real reference train is distinct from the toy pair.
4. Step/scrub/slow controls show both locking sides. At rest the escape wheel is stationary; at completion it advances. Use a symbolic view if precise contact is unknown.
5. Stiffer spring speeds the rhythm; increased rotational inertia slows it. Use two compare states and a visible count, no forced maths.
6. Disable impulse; balance decay is observable and eventual advance stops. Restore supply and explicitly restart if needed. Highlight cause and effect.
7. Test hints: “Is there energy?”, “Is motion reaching the catch?”, “Is the rhythm too fast?” Provide feedback for alternative attempts. Avoid real servicing instructions.
8. The simulated hands, energy and timing remain consistent. Offer optional deeper part labels and technical detail. Provide accessible reset.

## Art direction / interaction handoff

Use design research roles from existing W00 governance, but scientific and learning requirements here override decorative preferences. Use Oil UI for comparing art directions; Taste/UI References for reference interpretation; Anthropic frontend-design for implementation; Emil for winding, dragging, stepping, feedback; Motion Design for narrative sequencing; GSAP for presentation only; Three.js/Blender for spatial assets; Impeccable/Unslop and Vercel/Playwright for review. No extra skill research is required from the agent to understand the watch.

Use a visible progress cue without excessive badges. Teach one concept at a time with an action and consequence. Let readers skip or revisit chapters without losing the main simulation state. Use real browser screenshots and working interactions to judge visual quality, not static concept renders. All text and UI must accurately reflect model boundaries.
