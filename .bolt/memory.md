# Project memory

## Product intent & audience

- This site is a subsidiary/child site of **elsxglobal.com** (EvolucentSphere Ecosystem, © 2026 ELSxGlobal, a division of EvolucentSphere Pvt. Ltd.). It must present itself as the parent ecosystem site covering all divisions and product brands.
- Brand structure: four divisions — **ELSxTech, ELSxBPO, ELSxKPO, ELSxConsultancy** — plus product brands **EdgeFeed** (EdTech) and **VaultHost** (cloud). Six focus industries.
- Target audience: enterprise clients (340+ enterprises cited); B2B tech/operations services.
- Trust stats used on the site (synced to parent): ₹2,400Cr+ daily settlement volume, <2ms fraud telemetry, 99.9% uptime SLA, 92% forecast accuracy, 340+ enterprises.

## Brand personality & voice

- Enterprise-grade, authoritative, innovation-led; tone is direct and results-focused.
- **ƎE** is the official logo mark — used in navbar, footer, product/category cards, cross-division link cards, and favicon. Shared logo component exists; all new brand touchpoints should reuse it.

## Visual design & UX direction

- Design system: Tailwind CSS with semantic theme tokens; dark-first alignment matching the parent site's dark, high-contrast aesthetic.
- Dark mode is a first-class requirement, not an afterthought: a global dark-adaptation layer remaps light-only utilities (`bg-white`, `bg-gray-*`, `bg-blue-100`, `bg-brand-50/100`, borders, hover states, glass cards) to dark tokens.
- **Pattern to avoid**: hardcoding light-only Tailwind colors in components — this was the root cause of a site-wide dark-mode breakage (~45 files affected). Always use theme tokens or dual `dark:` variants; brand tint colors must switch with theme.
- Theme switcher logic is token-based and works correctly; favicon is the ƎE mark (SVG).
- Cross-division link cards and product category cards are established patterns for surfacing the ecosystem structure.

## Decisions, constraints & rationale

- Fixed dark mode via one comprehensive global override layer rather than editing ~45 files individually — faster, consistent, and catches hardcoded colors in future pages (new components should still prefer tokens).
- Replaced the old generic favicon with an ƎE favicon to enforce the official mark everywhere.
- Kept the existing division structure (already matched parent site) and only synced the trust stats to parent-site numbers.
- The old blue-square + "EvolucentSphere" wordmark asset (`logo-svg.svg`) exists but ƎE is the canonical mark.

## Open questions & assumptions

- Assumed parent-site stats (₹2,400Cr+, 92%, etc.) are current and approved for use on this site.
- Whether light mode should also be redesigned to match parent branding, or only dark mode is canonical — dark appears to be the brand-default.
- Deeper content sync (division detail pages, industry pages) with elsxglobal.com may be needed; only stats and structure were verified this turn.
- Confirm whether sub-pages/products need their own ƎE variants or lockups (e.g., ƎE + division name).