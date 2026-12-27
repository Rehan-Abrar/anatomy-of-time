# Gear train and hands

## Teen explanation

Two gears with different numbers of teeth turn at different speeds. If a 40-tooth gear drives a 10-tooth gear, the small one turns four times for each turn of the large one, in the opposite direction. More gear pairs can multiply that change. The watch uses these relationships to translate its rhythm into seconds, minutes and hours.

## Reference data [S04]

The following are tooth counts and measured major/outside diameters from an independent examination of a 6498-1, not factory CAD. The source calls the seconds wheel “Second Wheel”; here use “fourth wheel / seconds wheel” to distinguish it from the centre wheel. Each wheel and its own pinion share a shaft and rotate together.

| Shaft | Wheel teeth / outside mm | Pinion teeth / outside mm |
|---|---|---|
| Barrel | 88 / 17.30 | — |
| Centre | 80 / 12.48 | 12 / 2.54 |
| Third | 60 / 8.63 | 10 / 1.71 |
| Fourth | 70 / 8.42 | 8 / 1.26 |
| Escape | 15 / 6.34 | 7 / 0.97 |

Driving relationships are barrel wheel -> centre pinion; centre wheel -> third pinion; third wheel -> fourth pinion; fourth wheel -> escape pinion. Escape wheel teeth themselves interact with the pallets, not another conventional gear. [S07, S14]

For an external pair, using signed angles and a common positive axis convention:

`deltaDriven = -deltaDriver * driverTeeth / drivenTeeth`

In the ideal lossless case a speed increase trades away torque: the magnitude of output torque equals input torque divided by speed multiplier. A gear does not create power. Real friction reduces delivered power.

Ratios: 88/12 = 22/3; 80/10 = 8; 60/8 = 7.5; 70/7 = 10. Overall speed multiplication from barrel to escape = 4400. The centre-to-fourth ratio is 60; the centre-to-escape ratio is 600. Four external meshes imply the barrel and escape shaft rotate with the same sign when observed on the same side. Front/back views can invert apparent direction.

## Nominal net speeds

| Shaft | RPM magnitude | Period | Net degrees/beat magnitude |
|---|---:|---|---:|
| Barrel | 1/440 | 7 h 20 min | 12/4400 |
| Centre | 1/60 | 60 min | 0.02 |
| Third | 2/15 | 7 min 30 s | 0.16 |
| Fourth | 1 | 60 s | 1.2 |
| Escape | 10 | 6 s | 12 |

At 5 beats/s and 15 escape teeth, the escape wheel advances one tooth pitch per complete oscillation (24 degrees), or an average 12 degrees per beat. This is not an assertion that every real half-step is identical or rotates continuously. [S08, S14, S15]

## Motion works [S04, S09]

The cannon pinion carrying the minute hand is friction-coupled to the centre shaft; a minute wheel and its coaxial pinion transmit motion to the concentric hour wheel. Reported tooth counts: cannon pinion 12, minute wheel 36, minute-wheel pinion 10, hour wheel 40. Reduction = (36/12)*(40/10) = 12. The small seconds hand is driven by the fourth shaft. Minute and hour hands have the same rotation sense after two external meshes. Set-time interaction changes a display offset through the setting mechanism, not the base tick count or stored energy. Do not assume pulling the crown hacks/stops seconds; exact hacking behaviour not established here.

For an elapsed indicated time `t` in seconds and clockwise dial-angle convention with zero at 12 o'clock: seconds = 6*t degrees, minutes = 0.1*t degrees, hours = t/120 degrees, each modulo 360 for display. Apply setting offset to hours/minutes only in a simple non-hacking model. Use actual tick count or gear-derived angles rather than system clock. Keep unwrapped angles internally.

## Visual geometry and interactions

Outside diameter is not pitch diameter. For a schematic matched pair, choose a shared module and pitch radii `r=m*N/2`, with centre distance `r1+r2`. Real watch tooth forms and small pinions are specialised; do not claim generic involute or simplified cycloidal teeth are exact ETA parts. Measured outside diameters can guide scale, but not uniquely determine centre coordinates, tooth profile or exact mesh. [S04, S16]

Provide a small gear-pair experiment (e.g. 40:10) with a dot on each gear so rotations are countable. Then reveal the actual compound train, highlight one pair at a time, and connect to seconds and minute dials. Optional ratio numbers only; default lesson uses visible turns. Swapping teeth in sandbox must not silently alter the reference watch; if in a repair scene, display consequences and reset deliberately.
