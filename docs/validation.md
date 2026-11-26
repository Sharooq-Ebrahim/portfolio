# Validation history

## Quiet spotlight — 23 November 2026

The abstract hero artwork is replaced by a decorative mouse-reactive grid. The existing hero content, typography, spacing, navigation, and other sections are preserved.

- Before/after desktop and phone measurements matched exactly for the hero, name, headline, description, actions, footer, projects, and toolkit.
- Mouse input reveals the grid within a soft 180px radius. The overlay does not intercept clicks and has no idle animation loop.
- The effect hides on pointer leave, cancellation, scroll, window blur, and keyboard Tab. Coarse pointers and reduced-motion preferences use a static background.
- SVG patterns and a radial mask provide the effect with no additional assets or dependency.
- Final lint, TypeScript, and production build passed. The active spotlight was visually checked, and keyboard Tab hides the reveal while preserving normal focus navigation.

## Toolkit logos — 23 November 2026

- All 22 existing skills retain visible names, with 16 local brand SVGs and six Lucide concept symbols.
- Keyboard focus was checked on TypeScript: its logo changes from muted gray to blue and translates upward by two pixels. The visible focus outline remains intact.
- Checked desktop and 390px/320px phone layouts; no horizontal document overflow or overflowing skill links was found.
- Reduced-motion CSS disables the lift and transitions. Coarse-pointer styling keeps logos colored without relying on hover.
- Lint, TypeScript, and production build passed. No dependency was added. Sources and asset licensing are recorded in docs/skill-assets.md.

## Reference-informed redesign — 23 November 2026

The current design uses an original routed-line hero illustration, coral accents, and larger alternating project presentations. The reference informed visual hierarchy and project prominence; its particle background, assets, and layout were not copied.

- Lint, TypeScript, and production build passed.
- No animation dependency was added. The 27 SVG paths draw once, completing within four seconds. Pointer offsets update only on mouse movement; listeners and scheduled frames are cleaned up on unmount. Reduced-motion CSS disables drawing and translation.
- Smurl retains its genuine, sample-data interface preview and keyboard-accessible enlargement dialog. AuthCore's new illustration represents clients, the Go service, and PostgreSQL; it is labeled as a service overview.
- Experience has a direct navigation link. Categorized skills have one understated icon per category and no proficiency scores.
- Sharing artwork and browser theme color match the new identity.
- Browser review covered 1280px desktop, 768px tablet, and 390px/320px phone viewports. Document width matched the visible content width at the checked sizes.
- Mobile navigation focuses its first link, closes on selection, and restores toggle focus after Escape. The Smurl dialog focuses its close control and restores the preview trigger after Escape.
- Skills anchor placement, engineering disclosures, clipboard success feedback, one h1, and internal anchor targets were checked. No warnings or errors were captured in the browser console.
- Final production output: JavaScript 247.41 kB / 77.88 kB gzip; CSS 22.81 kB / 6.16 kB gzip.

Earlier Lighthouse and axe scores below are historical and do not measure this version.

## Simplified redesign — 23 November 2026

The current version replaces the editorial panels with a personal introduction, two selected projects, a categorized toolkit, compact professional experience, about, and direct contact links. No new dependencies were added. CSS animations draw the Go-to-React line once and reveal sections; reduced-motion preferences disable these effects.

Lint, TypeScript, and production build passed after implementation. Browser checks covered desktop, a 768px tablet viewport, and 390px and 320px phone viewports; no horizontal document overflow remained. The Smurl dialog opened with close-button focus and restored trigger focus after Escape. Mobile navigation opened with first-link focus, closed on navigation, and restored toggle focus after Escape. Copy email announced success. One h1 was confirmed and no browser warnings or errors were captured. The updated social sharing image was visually reviewed.

Lighthouse and axe results below belong to the previous design and must not be presented as fresh scores for this redesign.

## Previous editorial design — 21 November 2026

Reviewed on 21 November 2026 against the local production build.

## Build checks

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed.
- Production JavaScript: 256.89 kB / 79.67 kB gzip. Production CSS: 45.29 kB / 9.87 kB gzip.

## Lighthouse

Lighthouse 13.6.0, mobile emulation, local Vite production preview:

| Category | Score |
| --- | ---: |
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

Largest contentful paint: 0.8 s. Total blocking time: 60 ms. Cumulative layout shift: 0.005. These are local lab measurements; deployed results depend on hosting and network conditions. The full report is stored in the ignored `artifacts/lighthouse-mobile-final.json`.

## Accessibility and browser checks

- axe-core 4.14.0: zero violations at 390px and 1280px. One contrast check over the image-preview control needed manual review; its text uses a solid dark background and was visually checked.
- Reviewed narrow mobile, tablet, laptop, and desktop compositions, including 320px, 390px, 768px, 1024px, 1280px, and 1440px widths. No horizontal document overflow at the checked sizes.
- Mobile menu opens, closes after navigation, dismisses with Escape, and restores focus to its toggle.
- Smurl interface/architecture switch, expandable engineering notes, and image-preview dialogs work with keyboard input. Dialogs dismiss with Escape and restore trigger focus.
- Email copy announces success. Email, GitHub, LinkedIn, and resume links use the intended destinations.
- Internal anchor targets, active section navigation, semantic headings, and reduced-motion behavior reviewed.

Automated checks complement the manual browser review; this is not a formal accessibility certification or a physical-device test.

## Assets and deployment

- Smurl and Huddle previews show their actual interfaces with clearly disclosed sample data. Images are optimized WebP files; larger dialog images mount on demand.
- The generated one-page resume was rendered and visually checked. It uses the owner's supplied history because an original resume file was unavailable.
- The 1200 × 630 social image was visually checked.
- A separate build using a reserved example origin verified canonical metadata, absolute social-image URLs, robots.txt, and sitemap generation. The final build has no invented deployment domain.
- Configure `VITE_SITE_URL` with the final HTTPS origin before deployment; setup and Vercel/Netlify instructions are in the README.
