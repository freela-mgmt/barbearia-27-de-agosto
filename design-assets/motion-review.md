# Motion review

| Before | After | Why |
|---|---|---|
| Source cube continuous2000/500ms | Same cube timings plus offscreen/focus/hover/explicit pause | Retain source effect and permit reading/control |
| Source pointer tilt interpolation unavailable | Bounded ±4deg transform; exact temporal fidelity not asserted | Source settings prove effect, not exact interpolation |
| Source price/product hover cart | Stable service prices and direct booking | No fictitious checkout |
| Reduced-motion cube | Static manual gallery, no hero/quote transforms | Confirmed in browser: cube absent, transform none, next changed2/3 |
| Skip link focus state | focus-visible only | Do not expose skip link during pointer interaction |

Verdict: core observed motion implemented, unknown mouse inertia remains approximate. No WebGL scene added; source CSS cube retained. Transform-only updates are rAF batched; cleanup on unmount. Marketing500ms transition retains source, not a functional modal delay. Swiper keyboard movement not enabled; arrow controls and reduced alternative verified.

Temporal comparison found scroll direction inverted: corrected hero translation upward at approximately0.27px/CSSscrollpx from sampled reference document position; initial vertical position shifted48px upward. Gallery samples must move pointer outside to avoid intentional hover pause. See local motion-samples.json and recordings.
