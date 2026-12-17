# Government Page

**URL:** `/government/`
**File:** `src/pages/government/index.astro`
**Breadcrumb:** Home / Government
**Navigation:** in the navbar under **Adoption ▸ Policy & Research ▸ Government** (`src/lib/nav-items.ts`), and linked from the homepage's "Where to go next" section (fourth route card). Earlier drafts kept it out of the navbar; it was added on request in Dec 2026.

## What the Page Shows

Publicly documented government references, initiatives and engagement with GSF. The framing is deliberately conservative: **claims are written at the strength of the source** ("referenced", "included", "listed as a member"), and where a milestone could still be misread the text carries an explicit qualifier (the G-Cloud listing "a supplier listing, not a government procurement requirement"; the US bill "introduced in the 118th Congress and was not enacted"; SPRi "a policy research recommendation, not an adopted requirement"). Elsewhere, scope is carried by precise attribution (e.g. Defra's fifteenth point is "for its own service assessments"). **Meta-commentary about the links themselves stays off the public page** (per review feedback: "don't add internal stuff to public websites") — notes about what a link does or doesn't prove belong in this doc, not in milestone text. Qualifiers on the page are only the reader-facing kind that prevent a claim being misread.

**Redesign (Dec 2026, branch `government-page-redesign`).** Built from the reviewed HTML draft "Governments page update" (9 Dec 2026), then revised after Navveen Balani's editorial review of PR #130 (revision `dc8c4cf`, 14 Dec 2026). Every government body or group is one `Timeline` section, in the fixed order below. Each card carries: date, **headline** (`title`), sourced description, an optional reader-facing **caveat** and its **source links**. Sections with more cards than columns (`columns: 3` for Singapore, UK and Taiwan) wrap into rows, and each card then draws its own track segment. Sections with one or two cards stay card-width and centred.

**No public evidence badges (editorial review, Dec 2026).** The visible Adoption / GSF reference / SCI reference / Context / GSF member / GSF initiative / Commentary labels were removed: "Adoption" grouped recommendations, guidance and implementation and read as formal government adoption, and "Commentary" undersold the French industry guidance. Each card keeps an internal `evidence` value (`E` in the page frontmatter) for maintainers; it is never rendered. The headline and description carry the distinction instead, using this vocabulary:

| Evidence | Wording |
|---|---|
| A document names SCI | references SCI |
| Guidance advises using SCI | recommends SCI |
| A methodology incorporates SCI | builds on / incorporates SCI |
| A pilot measures using SCI | applies SCI |
| Formal adoption is documented | adopts SCI |
| Workshop participation | participates in |
| Technical contribution | contributes expert input |
| Future work under consideration | explores |
| Official announcement | announces |
| Effective membership | joins GSF |
| Catalogue entry | listed in a standards catalogue |

Keep explicit qualifiers only where the presentation would otherwise still mislead (currently: the G-Cloud supplier listing, the US bill's status, and the SPRi policy research recommendation).

**Source policy.** Use primary government, institutional or issuing-organisation publications. No third-party media coverage, either as card sources or in further-reading strips. An industry association's or research project's own publication is a primary source for its own statements (AFG, EXIGENCE, TNO), not evidence of government endorsement. Link the document itself, not a homepage; a homepage is not evidence of membership. Membership cards may rest on confirmed GSF records with approval to publish; add a public membership listing when one exists.

Page flow:

1. **Hero**: government membership CTA (unchanged).
2. **`StandardsBodies`**: "SCI: An international standard", two short paragraphs (SCI is published as ISO/IEC 21031:2024; it is listed in international and national standards catalogues as a common reference), then six tiles (ISO, IEC, SCC, AFNOR, DIN, ASN) linking to each catalogue entry. DIN links to its DIN Media catalogue page (replacing a table-of-contents download). Listing is not national adoption, regulatory endorsement or procurement eligibility, and the section makes no such claim.
3. **Timelines**: Singapore (6) · Denmark (2) · United Kingdom (6) · Taiwan (6) · World Bank and G7 (World Bank heading shortened from "International organisations" so it fits one line; rendered side by side in one band, World Bank first, with a gap and no divider, stacked on mobile; see `sideBySide`) · European Union (4) · Germany (4) · Netherlands (3) · United States (2) · South Korea, France and Norway (one card each, side by side in one band with no dividers, like World Bank and G7; this replaced an earlier "Additional countries" section on review, because the three are unrelated and are not one timeline). Section intros bold the key institutions with `<strong>` (passed as `bodyHtml`). Singapore’s intro names no institution, so it has no bold.
4. **`FurtherReading`** strip (in the Timeline's slot) under Singapore only: the full sentence from Tan Kiat How's 22 Jan 2026 opening address (checked verbatim against the MDDI transcript). The Eco-Business and two GovInsider press links were removed in the editorial review (media coverage). Denmark's official Danish quote and English translation sit inside its Nov 2025 card (item `quote`).
5. **`Testimonial`** and closing **`CTABanner`** (unchanged).

**Held from production.** A card with `hold: "<reason>"` renders in `npm run dev` (dot not ticked, amber "Held from production: …" note) and is **left out of production builds**. It is not marked as a completed event. Remove `hold` only when the reason is resolved. Currently held:

- **Taiwan, Dec 2026 ("GSF explores an international green software labelling framework"):** needs GSF approval for public disclosure. Do not imply a joint government commitment, an agreed label or a launch.

**Memberships.** The Municipality of Amsterdam (Dec 2026) was confirmed as a GSF member, with approval to publish, by GSF on 14 Dec 2026. It has no public announcement or directory entry yet, so the card has no source link; add one when available. DR (Danmarks Radio) was also confirmed on 14 Dec 2026, but its card and the intro sentence mentioning it were removed from the page at GSF's request (Dec 2026); do not re-add without approval. Norway's General membership was confirmed by GSF's membership announcement to the Steering Committee on 24 Nov 2026 (the card was already live before the redesign). The card links the agency's "About the agency" page, which describes the agency but does not itself prove membership; add a public membership listing when one exists.

**Earlier link audit (3–4 Dec 2026):** the original links were opened and content-checked (PDFs extracted; pages behind bot checks verified via Wayback snapshots). The ec.europa.eu WAF may reject automated clients; imda.gov.sg and edb.gov.sg return HTTP 202 to bots but load in browsers.

**Evidence check (14 Dec 2026, against the primary sources):**

- Singapore: 2024 speech (Janil Puthucheary) confirms first government to join GSF in 2023 ✔. 2026 speech quote checked verbatim ✔. Sep 2023 guidelines: SCI appears on PDF pages 21–26 and GSF is acknowledged ✔ (wording changed from "built on" to "include"). Jan 2026 enterprise guide says SCI "can be used for deeper software-level measurement" (PUE is the starting point), so "recommends" was softened to "points to" ✔. IMDA blog did not show the "global partner" wording in a machine-readable form, so that sentence and link were dropped.
- Denmark: Nov 2025 guidance (Wayback copy, PDF created 3 Nov 2025) uses SCI to determine the IT solution's share of time and resources on IT equipment; quote verbatim. On 14 Dec 2026 the card quote was extended to the two sentences of §3.1 (the first gives what SCI is used for), with a fuller English translation; footnote 4 links to iso.org and sci.greensoftware.foundation, now mentioned in the card ✔. The Apr 2025 card quotes the report's page 10 sentence verbatim (its inner quotation marks shown as single quotes), with an English translation. Apr 2025 report: DIGST's news archive dates the announcement 14.04.2025 ("Ny model udregner it-løsningers klimaaftryk"), and the original PDF (Wayback copy of `digst.dk/media/50lihnx0/…`, created 7 Apr 2025, "April 2025" on the cover) says on page 10 that the calculation of CO2e from infrastructure energy use builds on the SCI specification (footnote 12: ISO/IEC 21031:2024). The linked file (`…-09022026.pdf`) is a later upload of the same report; its file-name date is an upload date. digst.dk did not answer automated requests on 14 Dec 2026, so this was checked through Wayback.
- UK: GDSA joining month (Oct 2025) confirmed internally by GSF's own article `/articles/the-green-software-foundation-joins-the-uk-government-digital-sustainability-alli/` (16 Oct 2025); the card links the gov.uk membership listing.
- Taiwan: the Apr 2026 card (iThome report of Chuang Ying-chih's 10 April 2026 talk) was replaced, as agreed on 14 Dec 2026, by an Oct 2025 card sourced to MODA press release 17580 (2 Oct 2025, Department of International Digital Affairs): the proposed green digital services blueprint, including national green software standards, a voluntary label linked to green procurement and planning for a label grading system. It does not mention SCI. MODA has no official page for the April talk.
- Taiwan: MODA press release 21474 confirms 9 companies, 18 products, SCI measurement, the manifesto with TISSA and TIER, and that GSF witnessed it ✔. Nov 2025 handbook (checked 14 Dec 2026; the linked PDF is identical to the copy TIER shared, with an English translation): Chapter 4 §1 (p. 27) is on ISO/IEC 21031:2024 and calls SCI the main measurement standard followed internationally; Chapter 5 §2 proposes that the voluntary label's measurement follow SCI; Chapter 2 is excerpted from GSF material. The handbook is marked as a draft.
- G7: French Presidency overview dated 29/05/2026 and covers SCI for AI ✔ (dated May 2026).
- World Bank: blog article 2 June 2023 names GSF as developing standards and best practices ✔.
- EU / BEREC: draft report BoR (26) 187 (3 Dec 2026) references SCI (ISO/IEC 21031:2024) and SCI for AI and includes "Interview 8: Green Software Foundation"; consultation closes 29 January 2027, 17:00 CET ✔. Card is now a completed event; update it when the final report is adopted (planned Plenary 1, 2027).
- Germany: UBA 2025 report references GSF ✔. Blue Angel criteria PDF returned 404 to an automated request on 14 Dec 2026; re-check in a browser. The 2023 procurement-guide sentence was removed (not separately sourced).
- United States: handbook (Data & Society / GovAI Coalition, Jun 2026) lists GSF's SCI for AI score for training and operation emissions and has a GSF resource spotlight ✔. Markey press release returned 403 to automated requests; the AI Environmental Impacts Act of 2024 was introduced in the 118th Congress and not enacted.
- South Korea: SPRi recommendation is on printed page 24 (PDF page 21), not 25 ✔ (it suggests considering mandatory SCI information from major SW firms and public SW project participants).
- France: AFG guidance recommends asking suppliers for an SCI score or environmental impact report ✔.
- Full link re-check (14 Dec 2026): every remaining source link was opened and checked against its card's wording (blocked sites through the browser or Wayback):
  - **UK:** Defra moved its guidance from `/sustainability/` to `/digital-sustainability/`; the old metrics URL now redirects to an unrelated page. The card now links `measure/rate-of-emissions`, which says "Defra recommends the SCI for measuring carbon for a whole service" and credits GSF; the "starting with cloud, SaaS and managed services" detail was dropped (not in the new guidance). The assessment process link was updated to `service-standard/process`, and the fifteenth-point card now says services are rated "judged against the new point" (the process page; the earlier "based on the Greener Service Principles and metrics guidance" was not supported word for word). Defra strategy (GSF course for relevant roles), GDSA listing, Defra blog (15th point), Fylde (SCI in the AI policy's reference list) and G-Cloud ("Carbon Emissions calculation based on SCI standard") ✔.
  - **Germany:** the Blue Angel criteria V4 PDF is gone (404). The card links the current criteria, Version 6 (07/2026), which keeps the same GSF reference; the Jun 2024 date stays as when the reference first appeared. The UBA auditor training slides are gone from umweltbundesamt.de (404 with or without www); the card links the Wayback copy (Aug 2025), which names GSF. Ministry press release: awards on 11 June 2025 ✔.
  - **Catalogues:** ISO (Wayback), IEC, SCC (browser), AFNOR, ASN and DIN all list ISO/IEC 21031:2024 ✔.
  - **Other:** IMDA summit and Green Software Trials pages, MODA news/71 (25 Nov 2025 showcase, label framework, cites ISO 21031) and news/76 (30 Jul 2026), G7 declaration ("Ensuring Resilience and Resource Efficiency of the Digital Sector"), JRC (Wayback Sep 2026 copy names GSF), BEREC workshop report (30 Apr 2025, published 2 Oct 2025; GSF session "Philosophy of measurement"), EXIGENCE (Wayback), TNO (AWS and Accenture use SCI from GSF), RVO (lists GSF) and the Markey release (Wayback: GSF among endorsers) ✔.

Deliberately **not** included: endorsement or superlative language, confidential engagement details, working groups, policy/Policy Radar, industry case studies, academic members, roadmap, Assemblies, SCI self-certification, and everything the source PR (#127) marked UNVERIFIED or PLACEHOLDER. The Dec 2026 redesign deliberately **does** add the standards catalogue strip. Press coverage was tried in further-reading strips and removed in the editorial review.

## Dynamic vs Static

Everything is **static**. Content lives in the `standardsBodies` and `sections` arrays in the page frontmatter and renders through `StandardsBodies`, `Timeline` (with optional `FurtherReading` in its slot), `Testimonial` and `CTABanner`. Nothing comes from Notion or content collections. Sources are structured (`sources: [{ href, text? }]`, default text "View source"), not HTML inside descriptions.

### Components added or extended for this page

- **`Timeline`** (extended, backwards compatible): new optional item fields `title`, `quote` (`{ text, translation? }`, shown as a short quote in the card), `caveat`, `label` (`{ text, kind }`, supported but no longer used on this page), `sources`, `sourcePending`, `devNote` (dev-only maintainer note; this page uses it for held cards); new props `bodyHtml` and `columns`; a default slot after the cards. Cards that wrap draw per-card track segments instead of the animated `TimelineTrack`, at the same 12px thickness and rounded only at each row's ends, so every timeline line on the page matches. New prop `bare` renders without the section wrapper and container (as a subgrid), so the page can place several timelines side by side with their headings and tracks aligned. A one-card timeline shows a filled track. New prop `revealOnScroll` (used for every timeline on this page, off elsewhere) keeps the green track empty until the timeline scrolls into view, then fills it dot by dot (about half a second per milestone; `TimelineTrack` uses framer-motion `useInView`). Wrapped timelines sweep in card by card through a small IntersectionObserver script in `timeline.astro`. Both respect `prefers-reduced-motion` and run once per page view. Also fixes the 1-column grid (previously fell back to 5 columns). Pages that pass only `date` / `description` render as before.
- **`StandardsBodies`** (`src/components/standards-bodies.astro`): heading, optional subheading, a row of linked tiles (`abbr`, `name`, `where`, `href`).
- **`FurtherReading`** (`src/components/further-reading.astro`): unboxed strip with an optional pull-quote (`name`, `role`, `text`, `translation`, `source`) or note on the left, and headed link columns (`kicker`, `title`, `href`, `note`) on the right. A link with `highlight` leads with that line in regular weight (what the piece shows about GSF or SCI), with the title as a smaller link and the outlet and date after it; write highlights at the strength of the article. With `stacked`, the links sit in a horizontal row of three under the quote instead (used for Singapore).

These are new UI, so the redesign should go through design review before merge.

## Adding a milestone or a government body

Add the card to its section's `items`, with a `title`, an internal `evidence` value from `E` and `sources`. Write the headline and description with the vocabulary table above, at the strength of the source. Keep milestones chronological, with a date label the source can defend (a year, "2024–25" or "Ongoing"; do not invent dates). Items are completed events by default; mark an announced upcoming item `current: true` (pulsing dot). If a claim is not yet verified or approved for disclosure, add `hold: "<reason>"` and list it under "Held from production" above. A new body gets its own entry in `sections`; to show short sections side by side, add their ids to `sideBySide`. Set `columns: 3` when a section has more than four cards.

## Hero image

`public/assets/government-hero.webp` — custom government illustration (globe labelled ISO/IEC 21031 linked to a government building, certification rosette, university and policy documents). Replaced the earlier placeholder `government-hero.svg` (a copy of `partnerships-hero.svg`) in Dec 2026. Also used in the homepage "Governments & GSF standards" banner.

## Tone

**This page does not sell and does not overclaim.** State what the source documents, who did it and where the source is. A reference is a reference — not adoption, not endorsement; qualifiers make that explicit where needed. Calls to action are low-key, enquiry-style; say "become members" rather than "join".

## Spelling and date style

The page uses **US English** (Dec 2026): "organization", "program", "labeling", "data center", "digitalization", "catalogs", and the CTA reads "Inquire about government membership". Dates in running text are written month first ("July 30, 2026"). Leave proper names and quoted text as published (e.g. the Joint Research Centre). The `international-organisations` section id and the `/membership/enquire/` URL keep their original spelling so existing links don't break.

The Denmark section covers only the Danish Agency for Digital Government; DR is not mentioned on the page (see Memberships).
