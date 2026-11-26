# Editorial redesign audit

## Current visual direction

After reviewing the owner's reference on 23 November 2026, the portfolio gained a stronger hero, custom routed-line artwork, muted coral accents, and large alternating project showcases. The illustration draws once and gently responds to pointer position; motion preferences keep it static. Smurl's actual UI is presented on a larger indigo stage. AuthCore has a warm-toned service diagram. The simple page structure, verified content, and direct contact interactions remain.

## Superseded by the simpler design

On 23 November 2026 the owner approved a simpler personal portfolio. The page now leads with Sharooq's name, presents Smurl and AuthCore, puts technical skills immediately after projects, and removes oversized counters, decorative section numbers, and dense architecture panels. Professional history and contact functions are retained. A one-time connecting line between Go and React supplies a small signature animation. The remaining notes document the earlier editorial design.

## Findings in the previous implementation

- The hero split attention between the name, a second display headline, and a large, brightly colored toolkit widget. The engineering positioning lacked a single visual focal point.
- Featured work used the same enclosing card, header, buttons, and illustration treatment. Smaller projects repeated another card grid. This made the site feel assembled from interchangeable components.
- Many technical labels were extremely small. Colored surfaces and borders carried more visual weight than project explanations.
- The experience timeline emphasized generic role titles over employers and contributions. About, experience, and skills repeated experience facts without adding much hierarchy.
- The mock analytics dashboard was illustrative rather than evidence of the actual application.

## Implemented composition

- A thin typographic wordmark and four anchor links establish a common 1200px grid.
- The hero leads with one two-line engineering statement. Experience facts occupy an integrated ruled column; the toolkit motif is reduced to a quiet interface/service/data relationship.
- Work comes first. Smurl has story left and diagram right; AuthCore reverses the desktop composition. On tablets and phones, reading order follows the project explanation, then the diagram.
- AI Gateway and Huddle use compact editorial rows. PollStream remains a secondary repository link.
- Project explanations distinguish the engineering problem, implementation decision, and stack. Native details disclosures preserve the deeper implementation notes.
- Experience uses horizontal rules and separate date, company, and contribution columns. About provides a personal engineering narrative; expertise uses a label-and-list layout. Education and certification remain secondary.
- Contact uses a large statement and prominent working email link. Clipboard feedback, keyboard navigation, active anchors, reduced-motion behavior, and dynamic copyright remain intact.

## Content policy

Professional history and credentials are preserved from the supplied information because no resume file is present. Repository copy is based on the GitHub API, READMEs, and selected implementation files. Architecture diagrams explain verified code relationships and contain no invented traffic metrics. No GitHub credentials are needed or shipped to the browser.

## Verification

- Browser review at 320px, 390px, 768px, 1024px, and 1440px; no horizontal document overflow at the checked widths.
- Active section highlighting and all internal anchor targets checked.
- Mobile menu opening, link navigation, Escape dismissal, and restored toggle focus checked.
- Native project details disclosure and email-copy success feedback checked; the email points to the supplied mailto address.
- Exactly one h1 and semantic section headings; no captured browser warnings or errors.
- Reduced-motion behavior uses native media queries, a preference-change listener, and CSS rules. First-screen content stays visible while its subtle entrance settles; later sections reveal once through IntersectionObserver.
- Lint, TypeScript, and production build passed. No new dependencies were added.

## Final refinement

- Body copy is 16px; secondary metadata is at least 12px. Narrow screens use simplified vertical architecture flows rather than shrinking diagram labels.
- Genuine Smurl and Huddle captures replace empty or hypothetical interface visuals. Native image dialogs support Escape, focus containment, and focus restoration.
- Project notes explain the verified structure, an engineering trade-off, and a clearly proposed next refinement.
- The supplied LinkedIn profile appears in the hero, contact section, and footer. A newly prepared one-page resume uses only supplied professional facts and verified project links.
- The social preview, Person metadata, and optional deployment-origin configuration complete sharing and canonical/sitemap support.
- Removing the animation runtime cut the compressed JavaScript bundle from about 110KB to 80KB while preserving subtle reveals and reduced-motion behavior.
