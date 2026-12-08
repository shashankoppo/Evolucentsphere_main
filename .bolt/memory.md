# Project memory

## Product intent & audience

- This site is a subsidiary/child site of **elsxglobal.com** (EvolucentSphere Ecosystem, © 2026 ELSxGlobal, a division of EvolucentSphere Pvt. Ltd.), presenting the full ecosystem: four divisions — **ELSxTech, ELSxBPO, ELSxKPO, ELSxConsultancy** — plus product brands **EdgeFeed** (EdTech) and **VaultHost** (cloud). Six focus industries.
- Audience: top-tier enterprise clients (340+ enterprises cited); B2B tech/operations services.
- Quality bar (explicit user demand): the site must read as built/maintained by the world's top ~0.05% companies and experts — "world-class enterprise site" standard on every surface, no generic/template feel.
- Canonical parent-synced stats: ₹2,400Cr+ daily settlement volume, <2ms fraud telemetry, 99.9% uptime SLA, 92% forecast accuracy, 340+ enterprises. Per-division stats: 100+ deployments, 68% cost reduction, 92% forecast accuracy, 340+ projects.
- Compliance line used: PCI-DSS, SOC 2 Type II-aligned, RBI Cyber Framework.

## Brand personality & voice

- Enterprise-grade, authoritative, high-assurance; results-focused, precise copy. Voice aligned to parent positioning ("Enterprise transformation at the highest standard"; institutions that "cannot afford to compromise on precision or scale").
- Generic stock copy ("Transform Your Business") and invented stats are forbidden — only real, synced figures.
- **ƎE** is the official logo mark — navbar, footer, product/category cards, cross-division link cards, favicon. Reuse the shared logo component for all new brand touchpoints.

## Visual design & UX direction

- Tailwind CSS with semantic theme tokens; dark-first, high-contrast enterprise aesthetic matching the parent site.
- Dark mode is first-class: a global dark-adaptation layer remaps light-only utilities (`bg-white`, `bg-gray-*`, `bg-blue-100`, `bg-brand-50/100`, borders, hover states, glass cards) to dark tokens.
- **Pattern to avoid**: hardcoding light-only Tailwind colors in components — root cause of a site-wide dark-mode breakage (~45 files). Use theme tokens or dual `dark:` variants; brand tints must switch with theme.
- Premium hero pattern: token-based surfaces (not light-only white), refined type scale, tabular numerals for stats, quiet premium backdrop.
- Cross-division link cards and product category cards are established patterns for surfacing ecosystem structure.
- Known weak surfaces already fixed: homepage hero (rebuilt), both stat blocks, "Why Choose Us" section. Weakest remaining: homepage division cards (still generic).

## Decisions, constraints & rationale

- Fixed dark mode via one comprehensive global override layer rather than editing ~45 files — faster, consistent, catches future hardcoded colors; new components should still prefer tokens.
- Homepage rebuilt to enterprise standard: parent-site positioning headline, real compliance line, real synced stats (replaced invented "500+ Clients"/"15+ Years"), token-based hero surfaces.
- Kept existing division structure (already matched parent); synced stats only.
- Old blue-square + "EvolucentSphere" wordmark (`logo-svg.svg`) exists but ƎE is canonical; favicon is ƎE SVG.
- Prioritized fixing highest-visibility surfaces first (hero → stats → division cards next).

## Open questions & assumptions

- Assumed parent-site stats and compliance line are current and approved for this site.
- Whether light mode should be redesigned to match parent branding, or dark is the sole canonical theme (dark appears brand-default).
- Deeper content sync with elsxglobal.com (division detail pages, industry pages) may be needed; only stats and structure verified so far.
- Confirm whether sub-pages/products need ƎE lockups (e.g., ƎE + division name).
- Remaining homepage polish backlog: rebuild the four division cards with per-division parent stats.