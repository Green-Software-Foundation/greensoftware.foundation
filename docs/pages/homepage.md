# Homepage

**URL:** `/`
**File:** `src/pages/index.astro`

## What the Page Shows

The primary entry point to the site. Leads with the "silicon to screen" definition of green software, follows with the member-acquisition message ("the challenges you're solving alone, your peers are solving together"), then presents five member challenges as challenge/solution/impact stories, community reach, the four GSF functions, and routes visitors by role.

## Section Order

| # | Component | Background | Notes |
|---|-----------|-----------|-------|
| 1 | Hero | cream | "Sustainable technology, from *silicon to screen*" — the page `<h1>` |
| — | TextWithImage | cream | "Solving alone / solving together" — the membership proposition. Was the Hero until the silicon-to-screen reorder, hence the h2 |
| 2 | LogoMarquee | white | Member logos |
| — | SplitCards | cream | Problem statement + GSF Chair quote |
| — | CTACard | cream | "Governments & GSF standards" — government banner in the same rounded-box style as "Discuss your challenges with us" (light variant, green box), but `reversed`; placed straight after "You're not the first to face these challenges", linking to `/government/`. Uses `flushTop` (no top padding) so the gap above the card equals the gap below (80px desktop, 64px tablet, 48px mobile) |
| 10 | CommunityReach | dark teal | "International *collaboration*" (was "Our Reach"): interactive map + stats, placed straight after the government banner. With the map on, the stat boxes are ~12% smaller |
| 4–8 | TabbedSection ×5 | cream | Member challenge stories |
| 9 | CTACard | — | "Discuss your challenges with us". Illustration `challenges-discuss.webp` (501×232, wide and short) with `imageClass="h-auto w-full max-w-md"`, so the card is only as tall as the illustration (~207px at 448px wide) or the text, whichever is taller |
| 11 | FeatureGrid | — | "What we do" — four functions |
| 12 | ResourceCards | — | "Where to go next" — four routes by role (`columns={4}`) |
| 13 | ArticleCarousel | — | Featured content (conditional) |
| 14 | CTABanner | — | Final CTA |

**Spacing below the map:** the sections after "International collaboration" (the five stories down to the final banner) are wrapped in `<div class="home-tight">`, styled at the bottom of `index.astro` (homepage only). Same-coloured neighbours don't double their padding (the second section has no top padding), section padding is 72/56/40px (desktop/tablet/mobile) instead of 80/64/48, and the dark story cards' inner padding is 56/44/28px instead of 64/48/32. The final dark banner keeps its own padding. Roughly 10–11% shorter than before.

Section numbering in the comments is historical and has gaps — sections added later are labelled by name rather than renumbering the whole file.

## Dynamic Elements

### Featured articles

The ArticleCarousel pulls from the `articles` content collection, not from hardcoded data:

```js
const allArticles = await getCollection("articles", (a) => a.data.published !== false);
const featuredArticles = allArticles
  .filter(a => a.data.featured && a.data.lang === "en")
  .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
  .slice(0, 10);
```

The whole section is wrapped in `{featuredArticles.length >= 3 && (...)}` — it disappears entirely below three articles rather than rendering a broken carousel. To feature an article, set `featured: true` in its frontmatter. See [article carousels doc](../components/article-carousels.md).

### Organisation logos on the challenge stories

Each TabbedSection takes an `orgs` array built by the local `resolveOrgs()` helper, which resolves organisation names against `members.json` and sorts Steering members first:

```js
orgs={resolveOrgs(["Accenture", "Avanade", "EPAM", ...])}
```

Names are matched case-insensitively on `companyName`. A name that doesn't match any member still renders, but with an empty logo — so check spelling against `members.json` when adding one.

### Logo marquee

The standard LogoMarquee component. Data comes from `members.json`, not a separate logos file. See [logo marquee doc](../components/logo-marquee.md).

### Chair quote avatar

The SplitCards attribution photo (`/assets/team/gadhu-sundaram.jpeg`) is a Notion-fetched asset — `public/assets/team/` is gitignored and populated by `npm run fetch-notion`. See [notion doc](../notion.md).

## Static Elements

- **Hero "silicon to screen"** — tagline, the green software definition, the bridging line "Making that real takes four things" (`ctaLeadIn`), and four CTAs: Standards (`/standards/`), Policy (`/policy/`), Education (`/education/`), Community (`/community/`). All four use the `outline` variant deliberately — a filled button among outlines reads as a *selected* state and implies a tab strip, but these are plain links to four pages. Labels are the short forms so all four fit one row at `xl`; the "What we do" grid lower down uses the longer names (Policy & Research, etc.). Laid out with `ctaLayout="grid"` — 2×2, going 4-across at `xl`, so a set of four never orphans one button on its own row. These are the **same four destinations** as that grid — deliberate, as top-of-page quick nav, but keep the two in sync when either changes. Illustration is `/assets/silicon-to-screen.webp` (411×403, transparent). The Hero component uses a plain `<img loading="eager">` rather than [image.astro](../../src/components/image.astro), so this asset is *not* routed through the Netlify Image CDN. Not to be confused with `GS-Vision-stack2.png` in the "Revisiting Green Software" article, which is the labelled six-layer diagram
- **Membership proposition** — TextWithImage, `reversed`: the "solving alone / solving together" message with its CTA to `/membership/`. It cannot be a second Hero, because Hero renders `<h1>` and the page already has one. Its heading sits one step below the hero at every breakpoint (`text-2xl md:text-3xl lg:text-4xl` against the hero's `text-3xl md:text-4xl lg:text-5xl`) — that is the intended hierarchy, and it matches every other section heading on the site
- **SplitCards** — problem statement and the GSF Chair quote (quote text and attribution are hardcoded)
- **Five TabbedSections** — each with a badge, quoted heading, illustration, CTA to a story page, and challenge/solution/impact tab copy
- **Government banner** — CTACard after the SCI story (between the Measurement & Targets and Pilots to Implementation sections, so it follows the standards coverage), same component and box styling as the "Discuss your challenges with us" card but `reversed` (content left, image right): the SCI story above it has its image on the left, so the flip keeps the page's alternating image-side rhythm. (`reversed` was added to CTACard for this — it swaps sides on desktop only.): "Governments & GSF standards", conservative "referencing, exploring and applying" wording (American spelling: organizations, programs), CTA "Explore government activity" → `/government/`, illustration `government-hero.webp` (shared with the government page). Added Dec 2026
- **CommunityReach** — five hardcoded stats (course completions, LinkedIn, meetup, podcast, newsletter) plus the interactive map. The section has no button of its own; `/community/` is reached from the stats and the nav. Stats last checked 2026-12-10: meetup members updated to 13,700+ (13,714 on meetup.com/pro/gsf) and LinkedIn followers to 13,800+ (13,839, from the LinkedIn page). Still to confirm from GSF's own dashboards: Acast (podcast downloads), the course platform (completions), the newsletter tool (subscribers). The same figures also appear on `/about/` and `/community/`
- **Reach map** (interactive, built by `buildReachMap()` in `src/lib/reach-map.ts`, rendered by `src/components/reach-map.astro` inside CommunityReach). A key on the left, vertically centred beside the map on desktop (chips above the map on mobile), switches layers on and off, each with its own colour and shape:
  - **Meetup groups** (green pins): `src/lib/meetup-groups.ts`, a hand-maintained list of the 35 groups on [meetup.com/pro/gsf](https://www.meetup.com/pro/gsf/). Meetups are not in Notion. Pop-up: group, city and "Join on Meetup →". Online-only groups (`online: true`) aren't pinned; they're listed under "Online" in the full group list, which opens under the map from the "Find a group to join" link inside the Meetup groups box in the key.
  - **Members** (white circles) and **Academic institutions** (blue diamonds). In the key, Members shows the full member count (every organisation, including academic, government and not-yet-located members), with two subsets under it: Academic institutions and Government members (government bodies that are members, amber squares). Steering members are part of Members with no key item of their own; they show as white stars on the map, explained by a "★ Steering members (5)" line in the Members box. Switching Members off hides all of them. Data: ⚠️ currently `src/lib/map-members-placeholder.ts`, **temporary placeholder data** from the public member directory, with best-guess head offices, organisation types and founding status. Pop-up: name, Steering/General, Founding member, member since (year), description and a link. The link goes to the organisation's row on `/governance/#org-<slug>` when it has an Organization Lead in `people.json`, otherwise to its page in the member directory. All 78 members currently have a location. The 10 the directory gave no clue for were researched individually; each has an `hqNote` with its source and confidence (several are low). Members with `hq: null` are not plotted and are counted under the key.
  - **Government engagement** (hollow amber squares, a separate top-level layer because these are not members): the governments on `/government/` (`src/lib/map-governments.ts`, pinned at their capital, linking to `/government/#gov-<slug>`). G7 has no single location and isn't pinned. Government *members* (e.g. GovTech Singapore) are in the Government members subset under Members and link to their country's section on `/government/` when there is one
  - **GSF partnerships**: hidden until the data is built. A commented-out layer entry in `buildReachMap()` (`src/lib/reach-map.ts`) brings it back as a placeholder.
  - Key order: Members (and its subsets), Government engagement, Meetup groups (with "Find a group to join").
  - Organisations of one layer in the same city or metro area share one marker with a count. Each layer sits at a fixed on-screen offset from the city (pins above, members right, academic left, government members and government engagement below), so markers in one city don't cover each other at any zoom. Hovering any marker opens one pop-up for everything at that place, grouped by layer (e.g. "Tokyo · 3 on the map": the meetup group plus two members).
  - Layout: to keep the section compact, the map frame shows a band of the artwork (`VIEW_TOP` / `VIEW_HEIGHT` in `src/lib/reach-map.ts`), showing nearly the whole globe, and its top and bottom edges fade out so the map never ends in a hard line. On desktop the map column is nudged 3.5rem left (`--map-shift`) so the map sits more centrally on the page; its empty left edge slides just under the key. The region chips sit over the faded top of the map, centred under the heading on screens 1280px and wider (centred over the map column below that, so they clear the key); on mobile they sit above it. The map image has explicit width/height: without them the lazy-loaded image has no size inside the masked frame and never loads.
  - Region chips (World / Europe / Americas / Asia-Pacific) zoom to fixed frames (Europe zooms furthest) and dim markers elsewhere; their counts follow the layers that are switched on.
  - Pins are placed from latitude/longitude by `projectToMap()` (in `meetup-groups.ts`), fitted to the designer's Mercator artwork. The map image is `/assets/world-map-base.svg`: the designer's map with the pins removed, as a vector (SVGO-optimised, ~330KB, ~110KB gzipped) so it stays sharp when zoomed in up to 6×. A raster version looked pixelated when zoomed. `world-map.webp` / `world-map.svg` keep the original and are still used on `/community/`
- **Before going live:** move member locations, member-since dates and founding status into Notion. Add fields to the Members DB (HQ City, HQ Latitude, HQ Longitude, Member Since, Founding Member), export them in `scripts/fetch-notion-data.cjs`, and build the members/academia layers from `src/data/members.json` (using `organisationType`) instead of the placeholder file. Layer colours other than the brand green are proposals pending design review
- **FeatureGrid "What we do"** — Standards, Policy & Research, Education, Community
- **ResourceCards "Where to go next"** — four role-based routes: membership (`/membership/`), education (`/education/`), community (`/community/`) and government (`/government/`, added Dec 2026 with `shape-icon-4.svg` and `columns={4}` so the cards stay on one row at `lg`)
- **CTACard / CTABanner** — both point at `/membership/`

Note the page uses American spelling (`organizations`, `standardized`, `minimize`) while the rest of the site is predominantly British (`organisations`, `optimise`). Keep new homepage copy American for internal consistency.

## How to Update

| Change | Where |
|--------|-------|
| Change the "silicon to screen" tagline or definition | Edit the `Hero` props in `index.astro` — this is the page `<h1>`, so treat as a design/SEO change |
| Change the membership message or CTA | Edit the `TextWithImage` props in `index.astro` |
| Replace a homepage illustration | Membership message: `challenges-sustainability.webp`. Stories: `education-GSP.webp`, `SCI-ISO.webp`, `SOFT-pillars.webp`, `SCI-AI.webp`, `assemblies1-harmony-dark-bg.webp`. "Discuss your challenges": `challenges-discuss.webp`. All in `public/assets/`, set via `imageSrc` in `index.astro`. WebP goes through the Netlify Image CDN (transparency kept) |
| Replace the "silicon to screen" illustration | Replace `public/assets/silicon-to-screen.webp`. An SVG is preferable if the designer can supply one — `npm run build` runs `optimise-svgs`, and the current raster is only 411px wide against a 448px display slot, so it is soft on high-DPI screens |
| Add/remove a challenge story | Add or remove a `TabbedSection` block; the linked story lives in `src/content/stories/` |
| Change which orgs appear on a story | Edit the `resolveOrgs([...])` array for that section |
| Update reach stats | Edit the `CommunityReach` `stats` array |
| Add / remove a meetup on the map | Edit `src/lib/meetup-groups.ts` (name, city, country, region, lat, lon, url) |
| Add / move a government on the map | Edit `src/lib/map-governments.ts` (name must match the `governments` array on `/government/`) |
| Fix a member's location / founding status on the map | For now `src/lib/map-members-placeholder.ts`; once the Notion fields exist, edit the member in Notion |
| Feature an article in the carousel | Set `featured: true` in the article's frontmatter — do not hardcode articles here |
| Change member logos | Notion Members DB, then `npm run fetch-notion` — not in this file |
