# Government Page

**URL:** `/government/`
**File:** `src/pages/government/index.astro`
**Breadcrumb:** Home / Government
**Navigation:** in the navbar under **Adoption ▸ Policy & Research ▸ Government** (`src/lib/nav-items.ts`), and linked from the homepage's "Where to go next" section (fourth route card). Earlier drafts kept it out of the navbar; it was added on request in Dec 2026.

## What the Page Shows

Publicly documented government references, initiatives and engagement with GSF. The framing is deliberately conservative: **claims are written at the strength of the source** ("referenced", "included", "listed as a member"), and where a milestone could be misread the text carries an explicit qualifier (e.g. the Defra 15th assessment point "is a Defra initiative, not a government-wide change to the GDS Service Standard"; the G-Cloud listing "is a supplier offering, not a government procurement requirement"; the US handbook "is a resource for agencies, not a government procurement mandate"; the Blue Angel awards are "a related software sustainability initiative, not an adoption of GSF standards"). **Meta-commentary about the links themselves stays off the public page** (per review feedback: "don't add internal stuff to public websites") — notes about what a link does or doesn't prove belong in this doc, not in milestone text. Qualifiers on the page are only the reader-facing kind that prevent a claim being misread.

**Redesign (Dec 2026, branch `government-page-redesign`).** Built from the reviewed HTML draft "Governments page update" (9 Dec 2026, rounds 1–5). Every government body or group is one `Timeline` section, in the fixed order below (no longer engagement-start order, and single-milestone bodies no longer drop into a card grid). Each card carries: date, **headline** (`title`), sourced description, optional reader-facing **caveat**, an **evidence label** and its **source links**, all rendered by `Timeline` from the item fields. Sections with more cards than columns (`columns: 3` for Singapore, UK and Taiwan) wrap into rows, and each card then draws its own track segment. Sections with one or two cards stay card-width and centred.

**Evidence labels** (`L` in the page frontmatter): `Adoption` (solid teal: the body uses or recommends SCI/GSF material), `GSF reference` / `SCI reference` / `GSF & SCI reference` (outlined: named, not adopted; the label always says what is referenced), `Context` (grey: related, but the source doesn't name GSF/SCI), `GSF member` (lime), `GSF initiative` (dark), `Commentary` (amber: an industry body, not a government, e.g. France/AFG).

Page flow:

1. **Hero**: government membership CTA (unchanged).
2. **`StandardsBodies`**: "Where ISO/IEC 21031:2024 is catalogued", subheading "SCI, Software Carbon Intensity", a two-sentence explanation of what "catalogued" means (a standards body lists ISO/IEC 21031:2024 in its official catalogue, so it can be found, cited and referenced in policy and procurement), then six tiles (ISO, IEC, SCC, AFNOR, DIN, ASN) linking to each catalogue entry. A catalogue listing is not a government adoption, and the section makes no such claim.
3. **Timelines**: Singapore (6) · Denmark (3) · United Kingdom (6) · Taiwan (6) · World Bank and G7 (World Bank heading shortened from "International organisations" so it fits one line; rendered side by side in one band, World Bank first, with a gap and no divider, stacked on mobile; see `sideBySide`) · European Union (4) · Germany (4) · Netherlands (3) · United States (2) · South Korea, France and Norway (one card each, side by side in one band with no dividers, like World Bank and G7; this replaced an earlier "Additional countries" section on review, because the three are unrelated and are not one timeline). Section intros bold the key institutions with `<strong>` (passed as `bodyHtml`). Singapore’s intro names no institution, so it has no bold.
4. **`FurtherReading`** strip (in the Timeline's slot) under Singapore only (quote led by "Senior Minister of State, Singapore: opening address" as the `headline`, with Tan Kiat How and the event smaller beneath; then the three press links in an unlabelled row: Eco-Business and two GovInsider pieces). Removed on review: the United States strip (a note and the "From GSF" endorsement article) and the Denmark strip, whose official Danish quote and English translation now sit inside Denmark's Nov 2025 card (item `quote`).
5. **`Testimonial`** and closing **`CTABanner`** (unchanged).

**Cards without a public source yet** use `sourcePending: true`: DR and the Municipality of Amsterdam joining (Dec 2026) and Taiwan's "GSF and members begin work on an international green software label" (Dec 2026). They show "Source link to add (dev only)" in `npm run dev` and **no source link in production builds**. Replace `sourcePending` with `sources` once an announcement or member-directory entry is public; for the Taiwan card, strengthen "begin work on" to "launches" only when there is an announcement to link.

**Open decisions from the draft review (for Navveen):** keep the evidence labels or revert to free-text caveats; keep France (Commentary) or drop it; Taiwan Apr 2026 (iThome) says nothing about SCI until the Taiwan team confirms the article names it; the Singapore Oct 2024 "global partner" sentence and IMDA blog link are optional; Japan is held back until METI's own publication is found. Labels to double-check against sources: Taiwan Nov 2025 handbook (Adoption; SCI mention may be in images), US Jun 2026 handbook (GSF reference; not confirmed in text).

**Link and mention audit (3–4 Dec 2026):** every source link was verified to resolve and content-checked (PDFs extracted with PDFKit; pages behind bot checks verified via Wayback snapshots). The JRC PDF names GSF (confirmed via Wayback; the ec.europa.eu WAF may reject automated clients while serving browsers). The BEREC workshop report PDF records GSF's presentation. MODA news/71 is the 25 Nov 2025 showcase (label framework, cites ISO/IEC 21031) and news/76 the 30 Jul 2026 pilot expansion. imda.gov.sg and edb.gov.sg return HTTP 202 to bots but load normally in browsers (IMDA pages confirmed via Wayback; edb.gov.sg has no archive copy and could not be machine-verified). Two earlier dead links from PR #127 (Taiwan roadmap PDF, old G-Cloud listing 461692165553019) were replaced during the audit.

Deliberately **not** included: endorsement or superlative language, confidential engagement details, working groups, policy/Policy Radar, industry case studies, academic members, roadmap, Assemblies, SCI self-certification, and everything the source PR (#127) marked UNVERIFIED or PLACEHOLDER. The Dec 2026 redesign deliberately **does** add three things earlier versions left out: selected press coverage, but only in the further-reading strips and never as a card's source; and the standards catalogue strip. Card sources still follow the source rule above.

**Not yet done for the redesign:** the new and updated source links (Denmark, Netherlands, South Korea, World Bank, Germany Mar/Jun 2024, US Feb 2024, Defra metrics, Singapore Sep 2023 / Jan 2026, Taiwan Apr 2026, the six catalogue entries and the press links) have not been opened and checked against each card's claim the way the 3–4 Dec audit did for the original links.

## Dynamic vs Static

Everything is **static**. Content lives in the `standardsBodies` and `sections` arrays in the page frontmatter and renders through `StandardsBodies`, `Timeline` (with optional `FurtherReading` in its slot), `Testimonial` and `CTABanner`. Nothing comes from Notion or content collections. Sources are structured (`sources: [{ href, text? }]`, default text "View source"), not HTML inside descriptions.

### Components added or extended for this page

- **`Timeline`** (extended, backwards compatible): new optional item fields `title`, `quote` (`{ text, translation? }`, shown as a short quote in the card), `caveat`, `label` (`{ text, kind }`), `sources`, `sourcePending`; new props `bodyHtml` and `columns`; a default slot after the cards. Cards that wrap draw per-card track segments instead of the animated `TimelineTrack`, at the same 12px thickness and rounded only at each row's ends, so every timeline line on the page matches. New prop `bare` renders without the section wrapper and container (as a subgrid), so the page can place several timelines side by side with their headings and tracks aligned. A one-card timeline shows a filled track. New prop `revealOnScroll` (used for every timeline on this page, off elsewhere) keeps the green track empty until the timeline scrolls into view, then fills it dot by dot (about half a second per milestone; `TimelineTrack` uses framer-motion `useInView`). Wrapped timelines sweep in card by card through a small IntersectionObserver script in `timeline.astro`. Both respect `prefers-reduced-motion` and run once per page view. Also fixes the 1-column grid (previously fell back to 5 columns). Pages that pass only `date` / `description` render as before.
- **`StandardsBodies`** (`src/components/standards-bodies.astro`): heading, optional subheading, a row of linked tiles (`abbr`, `name`, `where`, `href`).
- **`FurtherReading`** (`src/components/further-reading.astro`): unboxed strip with an optional pull-quote (`name`, `role`, `text`, `translation`, `source`) or note on the left, and headed link columns (`kicker`, `title`, `href`, `note`) on the right. A link with `highlight` leads with that line in regular weight (what the piece shows about GSF or SCI), with the title as a smaller link and the outlet and date after it; write highlights at the strength of the article. With `stacked`, the links sit in a horizontal row of three under the quote instead (used for Singapore).

These are new UI, so the redesign should go through design review before merge.

## Adding a milestone or a government body

Add the card to its section's `items`, with a `title`, a `label` from `L` and `sources`. Keep milestones chronological, with a date label the source can defend (a year, "2024–25" or "Ongoing" — do not invent dates). Mark documented events `completed: true`; mark an announced upcoming item `current: true` (pulsing dot). Prefer a **primary government or official third-party source**; write the claim at the strength of the source, and if the link does not itself document the claim (a GSF-confirmed fact), record that caveat in this doc — not in the public milestone text. Add a reader-facing qualifier wherever a reference could be misread as adoption or a mandate. A new body gets its own entry in `sections`; to show short sections side by side, add their ids to `sideBySide`. Set `columns: 3` when a section has more than four cards.

Time-sensitive: the EU journey's **Dec 2026** BEREC item — update it once the draft report is published for consultation (expected ~9 Dec 2026 per BEREC Draft Work Programme 2027 §4.3) and flip it to `completed: true`, linking the report itself.

Known weak spot: Norway's link is the agency's website only (no public membership announcement existed as of November 2026). Replace the link when an announcement exists.

## Hero image

`public/assets/government-hero.webp` — custom government illustration (globe labelled ISO/IEC 21031 linked to a government building, certification rosette, university and policy documents). Replaced the earlier placeholder `government-hero.svg` (a copy of `partnerships-hero.svg`) in Dec 2026. Also used in the homepage "Governments & GSF standards" banner.

## Tone

**This page does not sell and does not overclaim.** State what the source documents, who did it and where the source is. A reference is a reference — not adoption, not endorsement; qualifiers make that explicit where needed. Calls to action are low-key, enquiry-style; say "become members" rather than "join".
