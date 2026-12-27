# Winding and storing energy

## What the teenager needs to understand

Wind a spring and it wants to unwind. If nothing controls it, it releases energy too quickly to be useful as a clock. The watch stores this energy in a small round barrel. Its click keeps the winding shaft from unwinding backwards. [S05, S06]

## Actual mechanism

In the conventional manual-wind mechanism the crown turns a stem and clutch/pinion arrangement; that drives winding pinion, crown wheel and ratchet wheel. The ratchet wheel turns the barrel arbor. The mainspring's inner end attaches to the arbor and its outer end is retained by the barrel. While winding, relative arbor/drum rotation adds spring deformation. During running the arbor is retained by the click and the spring drives the drum's teeth. The drum drives the centre pinion. The click is a spring-biased one-way catch; it is not the escapement. [S05, S06, S13]

The barrel contains a drum, lid, arbor and long thin spring strip. Winding concentrates much of the spring nearer the arbor; as it runs down more of the strip relaxes toward the outer wall. Real geometry is more complex than an evenly spaced spiral, and relaxed modern springs can have reversed curvature. A conventional manual-wind movement should not be illustrated with the slipping bridle of an automatic movement as a default. [S05, S10]

When the crown is pulled out, the setting lever and yoke shift a sliding pinion to engage setting gears; the crown now adjusts the hands rather than winding. Pushing it back restores winding mode. S02 p.18 confirms non-hacking time setting: if already running, the balance, train and small seconds continue while the hour/minute hands are set. Reverse winding rotation does not arbitrarily release stored energy. Direction depends on viewpoint; label the productive direction after defining coordinate conventions. [S06, S09]

## Internal mathematical model

For a toy ideal linear torsional spring: `torque = k * theta`; `E = 0.5 * k * theta^2`. Here theta is deformation relative to a reference, radians, k in N m/rad and E in joules. Real barrel torque is nonlinear, so if a measured torque curve exists, integrate it over winding angle. No curve, physical stiffness, energy capacity or precise crown-to-arbor ratio was obtained for this calibre. Do not label normalised values as joules or newton-metres.

Recommended main simulation: track remaining work as a dimensionless budget calibrated to nominal beat count (09). Display “wound” or “energy remaining” as a percentage of the model budget. If showing a toy spring with a quadratic energy graph, clearly separate it from this calibre's main reserve model. Never combine a quadratic winding display with a linear energy model and claim they represent the same quantity.

## Scene proposal

- Show a cutaway barrel with a visible spring and a crown. Drag to wind, or use a keyboard-accessible Wind button.
- In a separate sandbox release the unregulated spring; it unwinds quickly (qualitative, not a measured duration). Rewind/reset without affecting the main watch.
- Reveal the click: it holds the arbor so the useful output is the drum. The click sound from winding is different from the running watch tick.
- Stop at a safe virtual full-wind limit; show a gentle stop cue. Do not suggest forcing a real crown or opening a tensioned real barrel.

## Model constraints

Conserve the conceptual direction of input/output, avoid spring lines crossing or leaving the barrel, keep the spring strip attached at both ends in the conventional model, and do not imply more winding inherently makes the ideal watch tick faster. A real movement's rate can vary with torque/amplitude; this is beyond the nominal model.
