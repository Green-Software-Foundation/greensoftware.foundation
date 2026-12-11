# Government Page

**URL:** `/government/`
**File:** `src/pages/government/index.astro`
**Breadcrumb:** Home / Government
**Navigation:** in the navbar under **Adoption ▸ Policy & Research ▸ Government** (`src/lib/nav-items.ts`), and linked from the homepage's "Where to go next" section (fourth route card). Earlier drafts kept it out of the navbar; it was added on request in Dec 2026.

## What the Page Shows

Publicly documented government references, initiatives and engagement with GSF. The framing is deliberately conservative: **claims are written at the strength of the source** ("referenced", "included", "listed as a member"), and where a milestone could be misread the text carries an explicit qualifier (e.g. the Defra 15th assessment point "is a Defra initiative, not a government-wide change to the GDS Service Standard"; the G-Cloud listing "is a supplier offering, not a government procurement requirement"; the US handbook "is a resource for agencies, not a government procurement mandate"; the Blue Angel awards are "a related software sustainability initiative, not an adoption of GSF standards"). **Meta-commentary about the links themselves stays off the public page** (per review feedback: "don't add internal stuff to public websites") — notes about what a link does or doesn't prove belong in this doc, not in milestone text. Qualifiers on the page are only the reader-facing kind that prevent a claim being misread.

Government bodies with **two or more milestones** render as one `Timeline` journey each, ordered by when the engagement began (earliest first — the `order` field; Singapore leads from 2023). The **G7 is treated exactly like the countries** because GSF is neutral — no section gets special visual treatment. Bodies with a **single milestone** render together in a heading-less 3-column `CardGrid` after the timelines (date as the small label, body name as the card title, same sourced description). The split happens at render time (`journeys` vs `singles`), so a body moves into a timeline automatically once it has a second milestone. Backgrounds alternate white/cream through the timelines and into the sections below (driven by `journeys.length`).

**Source rule: milestones use primary government or official third-party sources where available — never GSF's own blog, articles, policy papers or sites.** Two milestones are GSF-confirmed facts whose links do not themselves document the claim: Norway's membership (link is the agency's website; no public announcement existed as of Nov 2026) and the BEREC Dec 2026 item (link is the BEREC Sustainability Working Group page, which describes the planned report, not GSF's input). That caveat is recorded here, not on the page.

The hero names no country or body — two short paragraphs (separated with `<br /><br />`, since Hero renders `body` with `set:html`) summarising the themes: policy, regulatory and industry guidance, research, capacity building, environmental impact measurement and pilot programmes. Keep it that way; the sections below carry the specifics.

Page flow:

1. **Hero** — government membership CTA (`/membership/enquire/`; government organisations are eligible for free General membership).
2. **Timelines** (in engagement order): **Singapore** (5, from 2023 — first government to join; Microsoft guidelines; Global Summit Singapore edition; green software trials; Practical Green Software Guide), **European Union** (4, from Apr 2024 — JRC guidance; BEREC ecodesign workshop, linking the summary report PDF directly because the report names GSF and its landing page does not; EXIGENCE, "Ongoing"; Dec 2026 BEREC *Sustainable AI for Greener Digital Infrastructures* contribution, marked `current: true` so it pulses — "The report is awaited.", linking the BEREC Sustainability Working Group page), **Germany** (2, from 2025 — Federal Environment Agency report referencing GSF; Blue Angel awards with the not-an-adoption qualifier), **United Kingdom** (5, from 2025 — Defra strategy requiring the GSF course; GDSA membership listing; Defra's 15th assessment point with the Defra-only qualifier; Fylde Council AI policy citing SCI; G-Cloud supplier listing with the supplier-offering qualifier), **Taiwan** (4, from Nov 2025 — MODA assessment handbook; 25 Nov 2025 showcase where the voluntary label framework was first presented (greenweb.moda.gov.tw/news/71); 30 Jul 2026 pilot expansion (news/76); Nov 2026 pilot results and Green Software Manifesto witnessed by GSF), **G7** (2, from May 2026 — ministerial declaration on digital sustainability; French Presidency measurement overview naming SCI for AI).
3. **Single-milestone cards** (heading-less 3-column `CardGrid`), in date order May → June → November: **France** (May 2026 — AFG financial-sector guidance recommending firms request an SCI score from software suppliers; the PDF was content-verified to contain "Demander aux fournisseurs un score SCI"), **United States** (Jun 2026 — Data & Society / GovAI Coalition AI procurement handbook), **Norway** (Nov 2026 — joins GSF as a General member, with a short description of the agency's remit under Norway's Ministry of Climate and Environment; the link identifies the agency, see the source-rule note above).
4. **`Testimonial`** — a quote on open standards as a common language for digital sustainability, attributed to Navveen Balani, Executive Director, Green Software Foundation (the existing Testimonial component; it adds the quotation marks itself).
5. **Closing `CTABanner`** — government membership (`/membership/enquire/`). (An IGO collaboration section existed during drafting and was removed per review feedback — no IGO content on the page.)

**Link and mention audit (3–4 Dec 2026):** every source link was verified to resolve and content-checked (PDFs extracted with PDFKit; pages behind bot checks verified via Wayback snapshots). The JRC PDF names GSF (confirmed via Wayback; the ec.europa.eu WAF may reject automated clients while serving browsers). The BEREC workshop report PDF records GSF's presentation. MODA news/71 is the 25 Nov 2025 showcase (label framework, cites ISO/IEC 21031) and news/76 the 30 Jul 2026 pilot expansion. imda.gov.sg and edb.gov.sg return HTTP 202 to bots but load normally in browsers (IMDA pages confirmed via Wayback; edb.gov.sg has no archive copy and could not be machine-verified). Two earlier dead links from PR #127 (Taiwan roadmap PDF, old G-Cloud listing 461692165553019) were replaced during the audit.

Deliberately **not** included: endorsement or superlative language, GSF-owned links, confidential engagement details, working groups, policy/Policy Radar, industry case studies, academic members, media coverage, standards catalogue/roadmap, Assemblies, SCI self-certification, and everything the source PR (#127) marked UNVERIFIED or PLACEHOLDER.

## Dynamic vs Static

Everything is **static**. Content lives in the `governments` array in the page frontmatter and renders through `Timeline`, `CardGrid` and `CTABanner`. Nothing comes from Notion or content collections. A small `link()` helper builds the source links inside descriptions (both components render them with `set:html`).

## Anchors (linked from the homepage map)

Each government's section has an anchor `#gov-<slug>` (e.g. `/government/#gov-united-kingdom`), made by `governmentAnchor()` in `src/lib/map-governments.ts`: on the Timeline `<section>` for journeys and on the card for single-milestone bodies. The homepage "International collaboration" map links to these. If you add or rename a government, update `src/lib/map-governments.ts` too (the name must match, and add the pin's city and coordinates).

## Adding a milestone or a government body

Keep milestones chronological, with a date label the source can defend (a year, "2024–25" or "Ongoing" — do not invent dates). Mark documented events `completed: true`; mark an announced upcoming item `current: true` (pulsing dot). Prefer a **primary government or official third-party source**; write the claim at the strength of the source, and if the link does not itself document the claim (a GSF-confirmed fact), record that caveat in this doc — not in the public milestone text. Add a reader-facing qualifier wherever a reference could be misread as adoption or a mandate. A new body gets an `order` value ranking its first engagement date against the others (renumber as needed). One milestone → it appears in the cards; two or more → it becomes a timeline. The Timeline grid caps at 7 columns, so split or merge milestones if a journey exceeds 7.

Time-sensitive: the EU journey's **Dec 2026** BEREC item — update it once the draft report is published for consultation (expected ~9 Dec 2026 per BEREC Draft Work Programme 2027 §4.3) and flip it to `completed: true`, linking the report itself.

Known weak spot: Norway's link is the agency's website only (no public membership announcement existed as of November 2026). Replace the link when an announcement exists.

## Hero image

`public/assets/government-hero.webp` — custom government illustration (globe labelled ISO/IEC 21031 linked to a government building, certification rosette, university and policy documents). Replaced the earlier placeholder `government-hero.svg` (a copy of `partnerships-hero.svg`) in Dec 2026. Also used in the homepage "Governments & GSF standards" banner.

## Tone

**This page does not sell and does not overclaim.** State what the source documents, who did it and where the source is. A reference is a reference — not adoption, not endorsement; qualifiers make that explicit where needed. Calls to action are low-key, enquiry-style; say "become members" rather than "join".
