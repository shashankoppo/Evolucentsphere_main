# Project memory

## Product intent & audience

- Child site of **elsxglobal.com** (EvolucentSphere Ecosystem, © 2026 ELSxGlobal, division of EvolucentSphere Pvt. Ltd.). Presents the ecosystem: four divisions — **ELSxTech, ELSxBPO, ELSxKPO, ELSxConsultancy** — product brands **EdgeFeed** (EdTech) and **VaultHost** (cloud), six focus industries.
- Audience: top-tier enterprise B2B clients (340+ enterprises cited).
- Quality bar: read as built by the world's top companies — deep sync of themes, coloring, copy, and details from the parent site; user reconfirmed full parent-site synchronization as the goal.
- Homepage narrative arc now complete, mirroring parent order: Hero → stats → clients → **"Four divisions. One integrated platform."** → **VaultHost — Cloud & Edge** → **Intelligence Layer** → services → Why Choose Us → Industries.
- **Intelligence Layer section added** (was backlog): "AI that doesn't just analyze — it acts." Four capabilities: Predictive Business Intelligence, Real-Time Anomaly Detection, Multi-System Orchestration, Action Gateway (safety rail). Parent stats: 14–90 day forecast horizon, 94.2% model accuracy, <200ms response.
- Canonical parent-synced stats: ₹2,400Cr+ daily settlement volume, <2ms fraud telemetry, 99.9% uptime SLA, 92% forecast accuracy, 340+ enterprises. Per-division: 100+ deployments, 68% cost reduction, 92% forecast accuracy, 340+ projects across 18 industries.
- Parent division taglines: ELSxTech "Intelligence-First Engineering"; ELSxBPO "Process Automation at Scale"; ELSxKPO "Decision Intelligence"; ELSxConsultancy "Strategic Transformation". VaultHost headline: "The infrastructure that never sleeps" — six products: VaultWorkers, VaultR2, VaultAI, VaultDNS, VaultD1, Zero Trust.
- Six industries: BFSI & Fintech, Healthcare & Pharma, Manufacturing & IoT, E-Commerce & Retail, Government & PSU, Logistics & Supply Chain.
- Compliance line: PCI-DSS, SOC 2 Type II-aligned, RBI Cyber Framework.

## Brand personality & voice

- Enterprise-grade, authoritative, high-assurance; copy synced from parent — no generic stock copy or invented stats.
- Parent tagline: "Enterprise transformation at the highest standard."
- **ƎE** is the official logo mark — navbar lockup (gradient badge + wordmark, subtitle "Ecosystem Parent"), footer, product/category cards, cross-division link cards, favicon. Reuse the shared logo component; avoid double-wrapping.

## Visual design & UX direction

- Tailwind CSS with semantic theme tokens; dark-first, high-contrast enterprise aesthetic derived from elsxglobal.com.
- Dark mode is a first-class global adaptation layer remapping light-only utilities to dark tokens.
- **Pattern to avoid**: hardcoding light-only Tailwind colors — root cause of a past site-wide dark-mode breakage (~45 files). Use tokens or dual `dark:` variants.
- **Color-transition system**: global ~250ms crossfade on backgrounds/borders/text/shadows; ~200ms for buttons/links.
- Premium hero pattern: token-based surfaces, refined type scale, tabular numerals for stats, quiet premium backdrop.
- Established patterns: cross-division link cards, product category cards, per-division stat blocks; Intelligence Layer section follows same token-based dark-first styling.
- Remaining weakest surface: homepage division cards (still generic vs. parent).

## Decisions, constraints & rationale

- Content sync strategy: parent site is source of truth for structure, copy, stats, theming, and visual direction.
- Dark mode fixed via one comprehensive global override layer rather than editing ~45 files; new components should still prefer tokens.
- Theme transitions solved globally (single crossfade layer).
- Homepage rebuilt to parent standard: real positioning headline, compliance line, synced stats (replaced invented "500+ Clients"/"15+ Years").
- Fixed runtime crash: `Landmark` Lucide icon used without import — build now passes; keep icon imports verified on new sections.
- Old blue-square + "EvolucentSphere" wordmark (`logo-svg.svg`) exists but ƎE is canonical; favicon is ƎE SVG.
- Prioritize highest-visibility surfaces first (hero → stats → division cards → spacing/hover polish).

## Open questions & assumptions

- Assumed parent-site stats, taglines, compliance line, and Intelligence Layer stats are current and approved for replication here.
- Whether light mode should be redesigned to match parent branding, or dark is the sole canonical theme (dark appears brand-default).
- Backlog: sync inner division pages' stats and copy to parent numbers (top next step).
- Confirm whether sub-pages/products need ƎE + division-name lockups.
- Homepage polish backlog: rebuild the four division cards with per-division parent stats and richer design; consistent section-spacing rhythm across inner pages; hover micro-interactions on division/industry cards.
- Visual verification is build/code-level only (no browser preview); user to flag any section needing visual tightening.