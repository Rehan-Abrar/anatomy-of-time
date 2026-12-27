# Uploaded evidence review — ETA technical communications and microscope screenshots

Revision 2 • 27 December 2026 • Reviewed all 8 pages of S03 and 24 pages of S02 (text and page illustrations), plus three screenshots of S04. This supersedes prior access limitations. Internal engineering notes, not website prose. No production CAD or real watch test was performed.

## Authority and key corrections

- S02: ETA CT 6498-1 FDE 482382 12, dated 6 May 2025. Use it for current specifications, functional behavior, and current position numbers. S03: ETA CT 6498-1 ESI 482403 05, dated 28 November 2014, marked CW21 use only; use its older exploded drawings for reference, not public asset redistribution or current service instructions.
- Diameter 36.60 mm, movement height 4.50 mm, 17 jewels, 2.5 Hz / 18,000 beats per hour, typical lift angle 44°. S03 gives 46 h running time; S02 explicitly distinguishes 46 h minimum and 52 h typical. Do not call 44° the amplitude.
- S02 p.18: two stem positions; position 1 is running/manual winding, position 2 sets time **without seconds stop** (non-hacking). Pulling crown out must not automatically stop oscillator, train or small seconds. A stopped watch does not start merely because the crown is pulled. Hour/minute setting is represented by a separate offset; normal running continues if already powered. Actual winding turns and exact crown-to-barrel ratio are still unknown.
- Use 2025 position numbers as canonical IDs or stable semantic IDs with a crosswalk. The old and new IDs are not interchangeable as ordering numbers. S02 pp.4–5: setting wheels 8/9 identical; variant/interchangeability data referred to ETAshop B2B.
- S02 p.11 and S03 p.7 show a seconds-wheel variant for movements with seconds versus without. Model the small-seconds version; its extended shaft carries the seconds indication. Do not confuse ETA's “second wheel” with an additional wheel between centre and third.

## Complete page index

| Page | 2014 guide (S03) |
|---|---|
| 1 | Specifications; plan views of both movement faces, crown/stem upward in drawing; professional repair warning. |
| 2 | Old position numbers, complete components and fasteners. |
| 3 | Component silhouettes and side views; plate, bridges, barrel internals, wheels/pinions, keyless works, escapement and balance. |
| 4 | Exploded dial-side hand-setting assembly, including stem, sliding/winding pinions, lever, yoke, springs and motion works. |
| 5 | Hand-setting assembly sequence, lubrication legend and fastener loosening values (not movement driving torque). |
| 6 | Full movement exploded assembly; shared shafts, stacked wheels/bridges, ratchet/crown wheel, click, barrel, escapement, regulator and shock absorbers; crown-wheel screw left-hand thread. |
| 7 | Base assembly sequence, lubrication and seconds-wheel variant. |
| 8 | Revision history and publisher details. |

| Page | 2025 guide (S02) |
|---|---|
| 1 | Specifications, two movement faces, professional repair warning. |
| 2 | Safety, environmental and symbol guidance; eye protection for real servicing. |
| 3 | Current spare-part names, positions, variants and GTINs. |
| 4 | Identical setting wheels 8/9. |
| 5 | Variant and interchangeability information referred to ETAshop B2B. |
| 6 | Time-setting assembly, stem, sliding/winding pinions, setting lever and main plate. |
| 7 | Lubrication and servicing notes; confirms reference-specific stem/lever assembly cautions. |
| 8 | Yoke, yoke spring, two setting wheels, minute wheel and jumper in exploded arrangement. |
| 9 | Lubrication and individual hand-setting parts. |
| 10 | Going train: escape, third, seconds and centre wheels, supported by train bridge; use spatial relationships, not the exploded separation as running Z coordinates. |
| 11 | Train lubrication, IS 29 reference for escape wheel, and seconds-wheel variants. |
| 12 | Barrel and barrel bridge, crown wheel ring, crown wheel, click spring, click and ratchet wheel. |
| 13 | Barrel replacement/prelubrication note; crown-wheel left-hand screw; component silhouettes. |
| 14 | Cannon pinion on dial side; pallet fork and bridge; balance assembly, bridge, stud support, lower index, regulator pointer and upper shock absorber. |
| 15 | Lubrication and balance/bridge parts; only one stud in the assembled system. |
| 16 | Hour wheel installed over central hand stack. |
| 17 | Hour-wheel lubrication and individual part. |
| 18 | Analog display, two crown positions, no seconds stop; stem and hand-fitting references. |
| 19 | Case/dial removal, dial fasteners, stem illustrations; some marked non-contractual. |
| 20 | Refers to separate manufacturing drawing for hand-fitting heights; those dimensions are not supplied. |
| 21–23 | Intentionally blank for A3 printing. |
| 24 | Revision history: 2025 revision 12 corrects position 14 text on page 10; 2024 terminology update; 2020 illustration format revision; older lubrication/variant updates. |

## All measured components

Source S04 table screenshot. Transcribed exactly, including original labels and rounded module estimates. Blank cells = unavailable, not zero. See machine-readable `reference-data/measurement-table-6498-1.json`.

| Name | Type | Major diameter (mm) | Teeth | Module constant | Module (mm, reported) |
|---|---|---:|---:|---:|---:|
| Setting Wheel | Wheel | 3.85 | 16 | 2.76 | 0.205 |
| Intermediate Setting Wheel | Wheel | 3.85 | 16 | 2.76 | 0.205 |
| Minute Wheel | Wheel | 8.3 | 36 | 2.76 | 0.214 |
| Minute Wheel | Pinion | 2.51 | 10 | 1.61 | 0.216 |
| Driver Cannon pinion | Wheel | 3.05 | 12 | 1.61 | 0.224 |
| Ratchet Wheel | Wheel | 13.76 | 56 | 2.76 | 0.234 |
| Crown Wheel | Wheel | 8.86 | 35 | 2.76 | 0.235 |
| Centre Wheel | Wheel | 12.48 | 80 | 2.76 | 0.151 |
| Centre Wheel | Pinion | 2.54 | 12 | 1.61 | 0.187 |
| Third Wheel | Wheel | 8.63 | 60 | 2.76 | 0.138 |
| Third Wheel | Pinion | 1.71 | 10 | 1.61 | 0.147 |
| Second Wheel | Wheel | 8.42 | 70 | 2.76 | 0.116 |
| Second Wheel | Pinion | 1.26 | 8 | 1.71 | 0.13 |
| Escape Wheel | Wheel | 6.34 | 15 | — | — |
| Escape Wheel | Pinion | 0.97 | 7 | 1.71 | 0.111 |
| Barrel | Gear | 17.3 | 88 | 2.76 | 0.191 |
| Balance Wheel | Bal | 14.05 | — | — | — |
| Hour Wheel | Gear | 8.73 | 40 | 2.76 | 0.204 |

The author reports microscope measurements, selected micrometer checks (Mitutoyo 293-821-30), calculations from measured centre distances and teeth, and repeat measurement of 6498-1 after earlier 6498-2 work and recalibration. Critical dimensions agreed within 0.07 mm and some within 0.005 mm. The sample was used/worn. This is cross-method agreement, not a certified tolerance or proof every value is correct. The table's module estimates are consistent with major diameter divided by (tooth count + module constant), approximately; these constants are source-reported profile assumptions, not independently validated factory specifications.

## Visual review of microscope images

The second screenshot contains six visible tiles, the third repeats its last two and adds two more. Eight unique views in total. Red measurement labels are too small to reliably transcribe; original individual image files and filenames are not supplied. Identifications below are functional visual observations, not confirmed file labels.

| Screenshot / tile | Visible observation | Use / confidence |
|---|---|---|
| 2 upper left | Balance assembly partly under a metal bridge, central ruby bearing and concentric/curved spring features; adjacent brass train wheel. | Balance/regulator appearance; high for assembly, no exact pivot dimensions. |
| 2 upper right | Large solid toothed metal disk with central arbor/bore. | Consistent with complete barrel/drum; not a view of spring internals. |
| 2 middle left | Brass spoked wheel with fine teeth and central pinion/shaft. | Compound wheel silhouette; exact wheel identity not established from screenshot alone. |
| 2 middle right | Dark irregular plate/lever assembly over several gears and screws. | Dial-side keyless works/jumper area; useful layered appearance, precise labels uncertain. |
| 2 bottom left = 3 top left | Large toothed winding-side wheel beside a small retained part and curved metal features, bridge engraved 17 JEWELS SWISS. | Consistent with ratchet and click region; do not treat engraving or fastener as a separate gear. |
| 2 bottom right = 3 top right | Small isolated silver-colored toothed component against perforated holder. | Small gear/pinion shape; no certain identity or count from cropped photo. |
| 3 bottom left | Gold-colored, mostly solid toothed disk with centre bore. | Wheel profile/material appearance; exact identity not confirmed. |
| 3 bottom right | Two small adjacent toothed wheels, adjacent lever/spring, larger wheel partly visible and stem/keyless region. | Supports stacked, functional hand-setting/winding geometry; exact centre distances and engagement not measured from screenshot. |

## Geometry and rendering rules from the actual drawings

- Orient the wristwatch dial crown at 3 and small seconds at 6. Keep bridge-side and dial-side views explicitly labelled. The same shafts project through the plate; flipping viewpoints reverses apparent rotation direction. Never mirror only one component.
- In S03 p.1 bridge-side view with stem upward, balance is lower-left, large ratchet wheel right of centre, crown wheel above/left of it, and train bridge on left. Rotate the entire drawing consistently for the crown-right view (balance then upper-left). S02 p.1 provides crown-right bridge and dial views; use these as topology references, not scaled manufacturing drawings.
- Under the large ratchet and barrel bridge sits the barrel. Ratchet wheel is coupled to barrel arbor, not barrel drum. Drum teeth drive centre pinion. Crown wheel and ratchet are winding train, not the going train.
- The centre, third, fourth and escape assemblies each have wheel and pinion on a common shaft. Mesh occurs between wheel and next pinion at the correct axial level; do not make all big wheels mesh edge-to-edge. Use separate Z layers, main plate and correctly anchored bridges.
- Main plate provides bearing seats and structural datum. Train bridge covers gear pivots; barrel bridge covers barrel/winding and centre bearing region; pallet bridge retains fork; balance bridge retains the balance and regulator assembly. Exploded drawing shows supported parts, not real assembly heights.
- Dial side contains keyless works and motion works, including driver cannon pinion and hour wheel; small seconds shaft is offset from centre. The balance must oscillate around its own arbor, and pallet fork about its own distinct pivot. A ruby is a bearing or contact surface, not decorative light.
- Measured diameters permit relative scale, e.g. barrel 17.30 mm and balance 14.05 mm versus 36.60 mm movement. For schematic mesh choose compatible pairwise pitch geometry and explicitly log resulting departures from reported outside dimensions. Do not derive exact centre coordinates, tooth form, root radii, escapement angles, or axial heights from screenshots or exploded artwork.
- Keep source images for private engineering reference unless redistribution rights are verified. Produce original illustrations; do not publish the CW21-only manual or copy its artwork into the website.

## Verified and unverified engineering consequences

Counts confirm 88/12 × 80/10 × 60/8 × 70/7 = 4400:1 barrel-to-escape magnitude, and 36/12 × 40/10 = 12:1 minute-to-hour reduction. Crown wheel 35 and ratchet 56 give 35/56 = 0.625 magnitude of ratchet turns per crown-wheel turn for the direct pair, not per external crown turn. Setting wheels 16/16 are equal; this alone does not define total crown-to-hands ratio. Balance 14.05 mm is an observed outside diameter, not sufficient to compute inertia. Independent reported module values differ even within known mating pairs: barrel/centre pinion .191/.187; centre/third pinion .151/.147; third/fourth pinion .138/.130; fourth/escape pinion .116/.111. Never independently construct gears from these values and expect exact mesh.

Still unavailable: calibrated planar centres, axial stack/hand fitting heights (S02 p.20 refers out), actual tooth profiles and tolerances, exact escapement contacts and banking geometry, measured mainspring torque and usable arbor turns, oscillator inertia/stiffness/damping/amplitude, full raw microscope photographs/filenames and independent centre-distance table. S02 refers to IS 29 for escape wheel; not supplied. These are NOT blockers for the teen-facing educational model. If exact CAD becomes a goal, acquire manufacturer drawings or actual measured geometry rather than guessing. Use the existing simulation contract for educational dynamics.

## Teen-facing implications

Show a real-looking movement with five understandable ideas: wind a spring; carry energy through gears; stop the gears from racing; let a wheel swing regularly; count those swings. Offer a crown push/pull experiment in an optional inspect mode, showing hand setting while the small seconds continues. Put part numbers, measured diameters, lubrication and mathematical models behind internal documentation or optional advanced explanations. Virtual repair only, never invite teens to open a wound real watch. Manufacturer drawings are service references for trained people.
