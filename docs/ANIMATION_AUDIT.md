# Animation audit

Principle: motion never hides content and never delays it. Everything is off under `prefers-reduced-motion`.

| # | Animation | Trigger | Duration | Delay | Easing | Properties | Threshold | Cost | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hero entrance (`.hero-in`) | Page load | 450 ms | none | `cubic-bezier(.2,.7,.2,1)` | opacity 0→1, translateY 8px→0 | n/a | Compositor only, once | Disabled |
| 2 | Section reveal (`.reveal`) | Element enters viewport (IntersectionObserver) | 500 ms | 0 (Learning cards: 80 ms steps) | same | translateY 10px→0 only. **Opacity is never changed** | 12% visible | Compositor only, observer disconnects after firing | Disabled |
| 3 | Button lift (`.btn`) | Hover | 200 ms | none | default | translateY −2px | n/a | Compositor only | Disabled |
| 4 | Learning card invert | Hover or focus-within | 150 ms | none | default | background and text colour | n/a | Paint, small area | Colour change stays (not motion) |
| 5 | Mobile menu | Click | instant | none | none | show/hide | n/a | none | n/a |
| 6 | Smooth scroll to anchors | Click on in-page link | browser default | none | browser | scroll position | n/a | none | Switched to instant |

Not used on purpose: parallax, scroll hijacking, continuous background motion, scroll-linked animation, animated counters, page transitions.
Removed from the previous version: the framer-motion library (no longer imported), floating blur blob, opacity-hidden scroll reveals.
Not implemented from the brief's "recommended" list: project image hover transitions (no project images yet) and timeline expansion (no per-milestone detail yet).
