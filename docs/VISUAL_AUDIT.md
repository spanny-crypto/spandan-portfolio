# Visual audit

## What was and was not inspected
- **Old live site:** not inspected in a browser. This environment could not reach spandanparakh.netlify.app.
  The audit of the old design is from its source code in this repository.
- **New build:** tested in real Chromium (Playwright) at 1440, 1024, 768, 430, 390 and 360 px.
  Mobile menu, project navigation, mailto and webmail links, no-JavaScript rendering and reduced-motion rendering were exercised.
  Screen recordings were not made.

## Problems in the old design (from source)
- Generic card grid with emoji icons and gradient chips on every section.
- Scroll reveals started at opacity 0 (content hidden until scrolled).
- `framer-motion` shipped to every visitor for simple fades.
- "Student. Builder. Founder." led the page; age-centred positioning.
- Achievements and project claims had no evidence classification or links.
- Navigation anchors only worked on the home page.
- Roughly 8 of 10 interactive elements were below a 44 px touch target.

## New build: measured results (local build, not live)
| Check | Result |
|---|---|
| Horizontal overflow at 1440/1024/768/430/390/360 | None |
| axe-core (WCAG 2.2 A/AA + best practice), 3 page types × desktop and phone | 0 violations after fixes |
| Lighthouse mobile | Performance 96, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse desktop | Performance 100, Accessibility 100, Best Practices 100, SEO 100 |
| LCP / CLS / TBT (mobile, simulated) | 2.4 s / 0 / 40 ms |
| INP | Not measurable in lab tests |

Fixes made during testing: "In progress" chip contrast, banner paragraph contrast.
Known gap: Google Fonts are loaded from Google's servers. Self-hosting would improve LCP and privacy.
