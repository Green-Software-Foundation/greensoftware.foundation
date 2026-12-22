# Standards Pages

Individual standards pages (SCI, RTC, WDPC, Open19, etc.) at `/standards/<slug>/`.

**Example:** `src/pages/standards/sci/index.astro`

## What the Page Shows

Each standards page is a long-form landing page for a specific GSF standard/project: hero, description, use cases, case studies, resources, timeline, project leadership, and related articles.

## Dynamic Elements

### Project data (from Notion)

- **Project metadata** — imported from `src/data/projects.json`. Each page looks up its project by slug (e.g. `projects.find(p => p.slug === "sci")`)
- **Lifecycle stage** — displayed as a badge in the hero, read from `projects.json`
- **Parent working group** — resolved from `projects.json` to show "A [WG Name] Project"
- **Project chairs** — the `leads` array from `projects.json` provides `fullName` and `roleLabel`. Notion's query order isn't guaranteed, so pages that need a deterministic display order (e.g. Chair before Vice Chair) should sort the array by `roleLabel` in the page itself rather than relying on array order — see the `leadRoleRank()` helper in `src/pages/standards/swi/index.astro`

See [Notion doc](../notion.md) for how `projects.json` is populated from the PWCIs database.

### Leadership (TeamGrid)

The TeamGrid component at the bottom of each page shows project chairs. It receives only names from `projects.json` and auto-resolves photos, companies, and LinkedIn from `people.json`. See [people component doc](../components/people.md).

### Article carousel (tag-based)

Each standards page filters articles by its tag (e.g. `"sci"`) and shows a carousel if 3+ articles match. See [article carousels doc](../components/article-carousels.md).

### Logo marquee

The standard LogoMarquee component showing member logos. See [logo marquee doc](../components/logo-marquee.md).

### Organisation logos on case study cards

Some standards pages (e.g. SCI) have hardcoded case study carousels where organisation names are matched against `members.json` to resolve logos at build time.

## Static Elements

Most page content is hardcoded in each page's Astro file:

- Hero copy (heading, description, CTAs)
- "What is [Standard]?" TextBlock
- "Why it Matters" sections (TextWithImage components)
- "How It Works" equation/diagram section
- Case studies carousel (hardcoded article references)
- Testimonials
- Research & Recognition cards
- "Built for Every Role" TabbedSection
- Mandatory Metadata Parameters section (conformance level tables for Level 1 and Level 2, with links to the specification on GitHub)
- Resource cards
- "Get Involved" CardGrid, including any "View the Project" links to the GSF Directory. These use the Directory's own slug, which can differ from the page URL: SWI is at `/projects/swe/`, SEI is at `/projects/sei/`
- Timeline milestones
- CTA banners

## How to Update

- **Change lifecycle stage or leads** — edit in Notion PWCIs DB, run `npm run fetch-notion`
- **Add articles to the carousel** — add the tag (e.g. `"sci"`) to the article's frontmatter `tags` array (see [article carousels doc](../components/article-carousels.md))
- **Edit page copy** — modify the Astro file directly (e.g. `src/pages/standards/sci/index.astro`)
- **Create a new standards page** — create a new Astro file; the data in `projects.json` is generated automatically from Notion but the page template is a code change. Also add the slug to `src/pages/standards/index.astro` (`standardDefs` array) and add a nav entry in `src/lib/nav-items.ts` under the appropriate Hardware/Software/Process section.

## Hardware Standards Pages

Currently three hardware standards have dedicated pages:

- **SILO** — `src/pages/standards/silo/index.astro` at `/standards/silo/`
- **WDPC** — `src/pages/standards/wdpc/index.astro` at `/standards/wdpc/`
- **Open19** — `src/pages/standards/open19/index.astro` at `/standards/open19/`

All three appear under the Hardware section in the nav (`src/lib/nav-items.ts`, SILO listed first) and in the standards index (`src/pages/standards/index.astro`, `standardDefs` array). Open19 reuses WDPC's icon/illustration assets as placeholders — dedicated SVGs should be added to `public/assets/standards/open19/` once available.

### SILO illustrations and layout tweaks

SILO has its own illustrations (WebP, in `public/assets/`): `hero-silo.webp` (hero), `industry-impact-hardware.webp`, `business-benefit.webp` and `environmental-impact.webp` (the three "Why SILO Matters" rows), `dev-operator-practitioner.webp`, `business-vendor-stats.webp` and `sustainability-teams.webp` (the three "SILO Audience" cards), and `dive-deeper.webp` (Dive Deeper). The "What is SILO?", tabbed architecture, use-case and Get Involved icons still reuse WDPC assets.

Unlike WDPC, the SILO "Business Benefits" section passes a plain bulleted `<ul>` through `TextWithImage`'s default slot instead of `iconFeatures`, and the "Dive Deeper" rows have no icons. A thin `border-accent-lighter` (#ebf2d4) divider sits between the logo marquee and the "Starting with an Assembly" section. Articles tagged `"open19"` / `"silo"` will automatically appear in each page's carousel.

### SILO hero CTAs — Assembly, White Paper, Companion Technical Note, and Project Q&A

The SILO page's hero `ctas` array (`src/pages/standards/silo/index.astro`) includes four links alongside "Visit the Directory" / "Back to Standards":

- **Apply to the Assembly** — links to the SILO Assembly detail page at `/assemblies/sustainability-interoperability-layer-for-operations-silo/` (`SILO_ASSEMBLY_URL` const at the top of the page frontmatter). This is a hardcoded URL, not a lookup from `assemblies.json` — same pattern used on the SCI for OpenTelemetry page (`src/pages/tools/sci-for-opentelemetry/index.astro`). If the Assembly's slug ever changes in Notion, update this const.
- **White Paper** — links out to the SILO white paper on GitHub (`SILO_WHITEPAPER` const at the top of the page frontmatter).
- **Companion Technical Note** — links to the internal companion note detailing the internal interoperability layer, published as a [research collection entry](research.md) at `/policy/research/silo-companion-technical-note/` (`SILO_COMPANION_NOTE` const).
- **Project Q&A** — links to a Q&A covering the problem SILO solves, its audience, roadmap, and how to get involved, published as a [research collection entry](research.md) at `/policy/research/silo-project-qa/` (`SILO_PROJECT_QA` const).

To update any of these links, edit the corresponding `const` at the top of `src/pages/standards/silo/index.astro` and its entry in the `ctas` array passed to `<Hero />`.

The Assembly also has a matching card ("Apply to the SILO Assembly") in the "Get Involved" `CardGrid` further down the page, using the same `SILO_ASSEMBLY_URL` const.

A "Starting with an Assembly" `TextWithImage` section (right after the hero/logo marquee) explains the Assembly process and links to it via the same `SILO_ASSEMBLY_URL` const — mirroring the equivalent section on the SCI for OpenTelemetry page (`src/pages/tools/sci-for-opentelemetry/index.astro`).

### SILO project leadership — TeamGrid

Unlike WDPC and Open19 (which only show a generic "Leading The Charge" recruiting banner with no named chair, or in WDPC's case a single hardcoded plain-text name line), SILO has removed that generic banner in favour of a `TeamGrid` section ("Project *Leadership*", placed just before the "Get Involved" `CardGrid`) that follows the same Notion-driven pattern as SCI and other software standards pages: `siloProject?.leads` (from `projects.json`, populated from an Active "Project Chair" Subscription in Notion linked to the SILO PWCI) supplies `fullName`/`roleLabel`, and `<TeamGrid>` auto-resolves the person's photo, company, and LinkedIn from `people.json` by name. See [People & Team Display](../components/people.md) for how to add/update a project chair in Notion.

### SCI hero CTAs — Specification, Course, and Guidance

The SCI page's hero `ctas` array (`src/pages/standards/sci/index.astro`) includes three links:

- **Read the Specification** — links to the ISO/IEC 21031:2024 spec (`https://grnsft.org/sci`).
- **Take the Course** — links to the SCI Fundamentals course (`https://grnsft.org/sci-fundamentals-course`).
- **SCI Guidance** — links to the SCI Guide site (`https://sci-guide.greensoftware.foundation/`), the same URL used by the "Browse the SCI Guide" tab CTA and the "SCI Guidance" resource card further down the page.

## Lifecycle Stages

The lifecycle stage badge comes from the `Lifecycle Stage` field in Notion's PWCIs database. On the standards overview page (`/standards/`), "Learn more" links are hidden for Proposal/Pre-proposal stages.
