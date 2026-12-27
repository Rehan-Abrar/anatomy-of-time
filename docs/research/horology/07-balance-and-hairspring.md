# The rhythm: balance and hairspring

## Teen explanation

Think of a playground swing. It moves back and forth in a regular rhythm and loses energy unless it receives little pushes. In a watch the wheel twists back and forth instead of swinging under gravity. A very thin spiral spring pulls it towards its resting position, while the escapement gives it little pushes. [S05, S19]

The mainspring stores useful energy over hours. The hairspring supplies the restoring force for the balance; it exchanges energy with the wheel many times every second. These are not the same spring.

## Developer physics

Ideal torsional oscillator: `I * theta'' + c * theta' + kappa * theta = appliedTorque`. I = rotational inertia (kg m²), c = damping coefficient (N m s/rad), kappa = torsional stiffness (N m/rad), theta in radians. With no damping or forcing, `f = sqrt(kappa/I)/(2*pi)`. For the 2.5 Hz reference `kappa/I = (5*pi)^2 = 246.740110... s^-2`. Exact I, kappa, damping, amplitude and escapement torque are not established. Use normalised parameters or a clearly documented idealised oscillator; do not invent SI-valued parameters.

Increasing stiffness raises natural frequency; increasing inertia lowers it. In a simple model, changing the effective active length of the hairspring can change its stiffness. Actual regulation also depends on spring shape, position and amplitude; ideal frequency is not a prediction for a serviced real watch. [S19, S20]

`f = 2.5 * sqrt(stiffnessFactor/inertiaFactor)` is a suitable optional calculation. Keep factors positive. A 4% stiffness increase with unchanged inertia yields roughly 2.54951 Hz, not 2.6. The main watch baseline is 2.5 Hz, with a beat every 0.2 s. In an ideal symmetric oscillator the beats occur near successive centre crossings, one in each direction, not at the endpoints.

Daily rate at constant frequency and unchanged nominal train: `86400*(f/2.5 - 1)` seconds/day. A frequency of 2.5001 Hz yields +3.456 seconds/day. This extrapolation assumes frequency remains constant; do not label a brief measured drift as a guaranteed real-world daily result.

## Amplitude and stopping

Amplitude is the maximum excursion from equilibrium, not the full angle between extremes. Frequency is how often the complete back-and-forth cycle repeats. The ETA lift angle (44°) describes a different quantity, not amplitude or lever travel. [S02, S21]

Without impulses damping reduces amplitude, while the ideal natural frequency is set by stiffness/inertia. With impulses an educational oscillator can sustain its amplitude. When amplitude is too low to unlock the lever, the train stops advancing. A start/reset may supply an initial virtual nudge; never create sustained oscillation from zero power indefinitely.

## Interaction

Let the visitor change spring stiffness and balance inertia in a separate sandbox with a reference oscillator. Use a beat counter and an accelerated comparison to reveal drift. Default language: “stiffer spring = quicker rhythm,” “heavier rim = slower rhythm if its size and spring stay the same.” Strictly inertia also depends on mass distribution, not just total mass. Show it by moving the same weights closer to or farther from the centre. Optional formula panel is for curious older learners. Show frequency and amplitude separately if both change. Distinguish tuning from winding.
