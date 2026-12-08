# Project memory

## Product intent & audience

- Subsidiary/child site of **elsxglobal.com** (EvolucentSphere Ecosystem, © 2026 ELSxGlobal, a division of EvolucentSphere Pvt. Ltd.), presenting the ecosystem: four divisions — **ELSxTech, ELSxBPO, ELSxKPO, ELSxConsultancy** — plus product brands **EdgeFeed** (EdTech) and **VaultHost** (cloud). Six focus industries.
- Audience: top-tier enterprise clients (340+ enterprises cited); B2B tech/operations services.
- Quality bar: must read as built by the world's top ~0.05% companies — "world-class enterprise site" standard on every surface, no generic/template feel.
- Canonical parent-synced stats: ₹2,400Cr+ daily settlement volume, <2ms fraud telemetry, 99.9% uptime SLA, 92% forecast accuracy, 340+ enterprises. Per-division: 100+ deployments, 68% cost reduction, 92% forecast accuracy, 340+ projects.
- Compliance line: PCI-DSS, SOC 2 Type II-aligned, RBI Cyber Framework.

## Brand personality & voice

- Enterprise-grade, authoritative, high-assurance; precise, results-focused copy aligned to parent positioning ("Enterprise transformation at the highest standard").
- Generic stock copy and invented stats are forbidden — only real, synced figures.
- **ƎE** is the official logo mark — navbar, footer, product/category cards, cross-division link cards, favicon. Reuse the shared logo component.

## Visual design & UX direction

- Tailwind CSS with semantic theme tokens; dark-first, high-contrast enterprise aesthetic.
- Dark mode first-class: global dark-adaptation layer remaps light-only utilities (`bg-white`, `bg-gray-*`, `bg-blue-100`, `bg-brand-50/100`, borders, hovers, glass cards) to dark tokens.
- **Pattern to avoid**: hardcoding light-only Tailwind colors — root cause of a site-wide dark-mode breakage (~45 files) and later of navbar scrolled-state/switcher-menu snap. Use theme tokens or dual `dark:` variants.
- **Color-transition system (established)**: global ~250ms crossfade on backgrounds, borders, text, shadows for theme switches; snappier ~200ms for buttons/links so interactions stay crisp. New color changes should inherit this timing.
- **Navbar logo lockup (fixed)**: single gradient badge with the ƎE mark + wordmark, balanced spacing; subtitle "Ecosystem Parent". Avoid double-wrapping the mark inside another colored box.
- Premium hero pattern: token-based surfaces, refined type scale, tabular numerals for stats, quiet premium backdrop.
- Cross-division link cards and product category cards are established ecosystem patterns.
- Fixed weak surfaces: homepage hero, both stat blocks, "Why Choose Us". Remaining weakest: homepage division cards (still generic).

## Decisions, constraints & rationale

- Dark mode fixed via one comprehensive global override layer rather than editing ~45 files — faster, consistent, catches future hardcoded colors; new components should still prefer tokens.
- Theme transitions solved globally (single crossfade layer) rather than per-component `transition-colors` — consistency and less repetition.
- Homepage rebuilt to enterprise standard: parent positioning headline, real compliance line, real synced stats (replaced invented "500+ Clients"/"15+ Years"), token-based hero surfaces.
- Old blue-square + "EvolucentSphere" wordmark (`logo-svg.svg`) exists but ƎE is canonical; favicon is ƎE SVG.
- Prioritize highest-visibility surfaces first (hero → stats → division cards → spacing/hover polish).

## Open questions & assumptions

- Assumed parent-site stats and compliance line are current and approved for this site.
- Whether light mode should be redesigned to match parent branding, or dark is the sole canonical theme (dark appears brand-default).
- Deeper content sync with elsxglobal.com (division/industry detail pages) may be needed; only stats and structure verified so far.
- Confirm whether sub-pages/products need ƎE lockups (e.g., ƎE + division name).
- Homepage polish backlog: rebuild the four division cards with per-division parent stats; consistent section-spacing rhythm across inner pages; hover micro-interactions on division/industry cards.