# Unresolved Research Questions — W01

Honest register of missing evidence. None blocks the schematic educational model; each lists what
would resolve it if exact fidelity is ever pursued. Do not silently fill these gaps. Requests for
the project research assistant are marked **RA**; everything else is an accepted approximation or
owner-supplied optional material.

| ID | Missing information | Why it matters | Required by | Approximation sufficient? | Blocks implementation? | Evidence needed to resolve | Owner |
|---|---|---|---|---|---|---|---|
| UQ-01 | Exact pivot coordinates / planar centre distances for the 6498-1 | True layout and mesh geometry | W04 assets / optional advanced | Yes — shared-module schematic layout | No | Calibrated planar coordinate table or dimensioned drawing | **RA** (optional) |
| UQ-02 | Axial heights and hand-fitting stack (S02 p.20 refers to a separate drawing) | Layer spacing in 3D | W04 assets | Yes — representative layers | No | ETA manufacturing drawing or measured stack | **RA** (optional) |
| UQ-03 | Exact tooth profiles, root radii, profile shift; IS 29 escape tooth spec | True mesh/contact | optional advanced | Yes — schematic profiles | No | ETA/IS 29 spec or measured profiles | **RA** (optional) |
| UQ-04 | Escapement contact/banking/draw geometry and exact drop/run-to-banking angles | Realistic contact close-up | W04/W06 escapement view | Yes — equal 12° half-steps, symbolic contact, labelled | No | Detailed escapement geometry or measured CAD | **RA** (optional) |
| UQ-05 | Measured barrel torque vs winding angle, physical spring stiffness/energy, usable turns | True torque/power reserve physics | — (not modelled) | Yes — normalised budget | No | Bench torque curve & spring data (owner/RA) | **RA** (optional) |
| UQ-06 | Physical balance inertia, hairspring stiffness, damping, amplitude in degrees, escapement impulse torque | Real oscillator dynamics and amplitude | — (not modelled) | Yes — normalised factors/envelope | No | Timing-machine/oscillator measurements | **RA** (optional) |
| UQ-07 | Exact crown-to-barrel ratio and number of winding turns | Winding gesture realism | CH02 polish | Yes — virtual gesture gain | No | Manufacturer or measured turn count | **RA** (optional) |
| UQ-08 | Original individual microscope images and raw measurement labels/values (S04) | Verifying the 18 rows | W04 optional | Yes — table already transcribed | No | Original files from Watchmaking.io author | **RA** (optional) |
| UQ-09 | Beat error / real alternating beat intervals | Advanced diagnostics | optional | Yes — symmetric ideal model | No | Measured acoustic timestamps | **RA** (optional) |
| UQ-10 | Rate variation with torque/amplitude (real watches) | Realistic rate changes as reserve falls | — (explicitly out of scope) | Not modelled; disclosed | No | Bench rate-vs-amplitude data | **RA** (optional) |
| UQ-11 | Winding-mode and setting-mode internal clearance/geometry detail of keyless works | Explaining exact keyless kinematics | CH02/CH08 optional | Yes — schematic functional view | No | Service manual section drawings (S02 exists) | internal (S02) |
| UQ-12 | Handling of visibility-change policy and audio aggregation at high speed | Implementation detail | W03 | Yes — documented policy in contract | No | Project decision (ADR if needed) | internal |
| UQ-13 | Lift-angle use beyond definition (if a timegrapher view is added) | Advanced timing display | optional | Yes — explain concept only | No | Witschi training material (not reviewed) | **RA** (optional) |
| UQ-14 | Exact ETA measurement variance/tolerances | Manufacturing accuracy | never required | Not needed | No | Factory inspection data | out of scope |

## Questions specifically for the research assistant (optional, non-blocking)

1. If exact CAD becomes a goal: calibrated pivot coordinates, axial layers and hand-fitting stack.
2. If a faithful escapement close-up is desired: pallet/banking/draw geometry or a validated
   reference drawing.
3. If torque/amplitude realism is desired: measured mainspring torque curve and oscillator
   parameters.
4. If a real timegrapher display is desired: beat-error methodology reference.

Until such evidence arrives, the model remains an **educational approximation** and must be
labelled as such. No new external research was undertaken in W01.
