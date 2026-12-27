# Structure, mechanical geometry and visual asset constraints

## What learners need to see

The metal plates hold the movement together. Shafts spin in tiny bearings, many made from synthetic jewels. Bridges support the other ends of shafts. The tiny red jewels are useful mechanical surfaces, not merely decorations. [S02, S10, S17]

## Model layers

1. Dial and hands (separate small seconds display).
2. Dial-side motion works and keyless works (only reveal when explaining them).
3. Mainplate with pivot locations.
4. Barrel, going train and associated pinions at their correct relative levels.
5. Bridges and supports.
6. Escape wheel, lever, roller, balance and hairspring.
7. Representative bearings, screws and other structural details when useful.

The movement is nominally 36.6 mm wide by 4.5 mm high [S01/S02]; these are reference envelope dimensions, not measured individual dimensions. S04 reports 14.05 mm outside balance diameter, and individual gear outside diameters in 05. Do not infer exact axial heights or centre coordinates from outside diameters. A technical service manual is not a production drawing. Both uploaded ETA manuals have now been read and their illustrations inspected. See 14 for the topology and component crosswalk. The drawings are service illustrations, not dimensioned manufacturing CAD. Raw microscope photo labels and exact centre distances remain unavailable.

## Asset implementation rules

- Model each rotating assembly on a local shaft pivot. Wheel + pinion rigidly share the pivot and angle; separate escape/lever/balance axes.
- Give every component an ID and metadata: role, parent/shaft, orientation, dimensions, provenance, mesh source and approximation status.
- Distinguish front (dial) and rear (movement) coordinate views; use an explicit handedness and consistent local rotation sign.
- In schematic gears, use common compatible pitch geometry per mesh; allow layer separation for compound shafts. Do not blindly reuse independently estimated modules for both partners.
- Make tooth counts accurate for teaching views; tooth profiles may be schematic. For escape teeth, use an appropriate asymmetric/club-style schematic rather than a normal spur gear.
- Barrel, spring, arbor and lid must be distinct. Balance rim and hairspring must not rotate as one rigid decorative disc; inner attachment moves relative to fixed outer attachment in the spring representation.
- Exploded view is a presentation transform only. Returning to assembled mode restores exact stored local transforms, not a fresh random layout. Moving layers cannot change mechanical state.
- Use section/cutaway views rather than transparent-everything overlays. Maintain readable silhouettes. Avoid unneeded realistic screw threads and heavy metal textures.
- Choose SVG for an explanatory close-up if it is clearer; use Three.js for spatial inspection, not mandatory for every chapter. Avoid claims of exact scale or tolerances in educational views.

## Review gates

Compare original rendered diagrams with reference material (S01/S02/S03/S08/S17); record what was actually inspected. Do not copy diagrams or reuse competitor assets without licence. Check visible overlaps at all animation stages, especially escape tooth/pallet, roller/fork, wheel/pinion engagement, hairspring attachment and bridges. If a geometrically faithful contact is not supportable, use a clearly diagrammatic symbolic interaction rather than a false photorealistic one.

Exact centre coordinates, pallet contours, banking angles for this calibre, spring lengths/widths, axial clearances and tolerances remain unknown. Do not turn general AWCI guidance into calibre-specific tolerances. [S17]
