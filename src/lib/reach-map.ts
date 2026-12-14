/**
 * Builds the data for the interactive "International collaboration" world map on the homepage:
 * one marker per place per layer, each with the pop-up content for the
 * organisations or groups at that place.
 *
 * Layers: meetup groups, members (with academic institutions and government
 * bodies as subsets), government engagement (the countries on /government/), and a
 * "Partnerships" placeholder (coming soon, no data yet).
 */
import { meetupGroups, projectToMap, MAP_WIDTH, MAP_HEIGHT, type MeetupRegion } from "@/lib/meetup-groups";
import { mapMembersPlaceholder, type MapMember } from "@/lib/map-members-placeholder";
import { mapGovernments, governmentAnchor } from "@/lib/map-governments";
import { orgAnchor } from "@/lib/utils";
import peopleData from "@/data/people.json";

export type LayerId = "meetups" | "members" | "steering" | "academia" | "government" | "engagement" | "partnerships";

export interface MapLayer {
  id: LayerId;
  label: string;
  /** Shape drawn on the map and in the key */
  shape: "pin" | "circle" | "star" | "diamond" | "square" | "square-outline";
  count: number;
  comingSoon?: boolean;
  /** Shown in the key with a placeholder count, but no markers yet */
  placeholder?: boolean;
  /** Sub-layer of another layer (e.g. academic institutions are members) */
  parent?: LayerId;
  /** false = no item in the key (its markers follow the parent's toggle) */
  inKey?: boolean;
}

export interface MapBadge {
  label: string;
  tone: "accent" | "plain" | "gold";
}

export interface MapEntry {
  title: string;
  subtitle?: string;
  description?: string;
  badges: MapBadge[];
  link?: { text: string; href: string; external: boolean };
}

export interface MapMarker {
  id: string;
  layer: LayerId;
  region: MeetupRegion;
  /** Position as % of the map width/height */
  left: number;
  top: number;
  /** Place name shown as the pop-up heading when several entries share a marker */
  place: string;
  entries: MapEntry[];
  /** Larger marker (e.g. contains a Steering member) */
  emphasis: boolean;
  /** Markers of other layers at the same place: their entries are shown in the same pop-up */
  nearby: string[];
  /** Position in map px (for grouping nearby markers) */
  x: number;
  y: number;
}

export interface ReachMapData {
  layers: MapLayer[];
  markers: MapMarker[];
  regions: { id: MeetupRegion; label: string; count: number; scale: number; tx: number; ty: number }[];
  /** Members with no confirmed location (not plotted) */
  unplacedMembers: string[];
  /** Online-only meetup groups (listed, not plotted) */
  onlineGroups: { name: string; url: string }[];
}

/**
 * The map frame shows a horizontal band of the artwork (map px). It is set to
 * show nearly the whole globe; the frame's top and bottom edges fade out.
 */
export const VIEW_TOP = 20;
export const VIEW_HEIGHT = 1055; // nearly the whole artwork (it spans y 10–1069); edges fade out

const regionLabels: Record<MeetupRegion, string> = {
  europe: "Europe",
  americas: "Americas",
  "asia-pacific": "Asia-Pacific",
};

const regionFor = (lon: number): MeetupRegion => (lon < -30 ? "americas" : lon > 60 ? "asia-pacific" : "europe");
const pct = (v: number, of: number) => Math.round((v / of) * 10000) / 100;
const yearOf = (iso: string) => iso.slice(0, 4);


/** Organisations that have an Organization Lead row on /governance/ */
const orgsWithLeads = new Set(
  (peopleData as any[])
    .filter((p) => p.groups?.includes("organisationalLeads") && p.company)
    .map((p) => String(p.company).toLowerCase()),
);

function memberLink(m: MapMember): MapEntry["link"] {
  if (orgsWithLeads.has(m.name.toLowerCase())) {
    return { text: "Meet their people at GSF →", href: `/governance/#${orgAnchor(m.name)}`, external: false };
  }
  return {
    text: "View in the member directory →",
    href: `https://directory.greensoftware.foundation/members/${m.directorySlug}`,
    external: true,
  };
}

function memberEntry(m: MapMember): MapEntry {
  const badges: MapBadge[] = [];
  if (m.level === "Steering") badges.push({ label: "★ Steering member", tone: "gold" });
  else badges.push({ label: "General member", tone: "plain" });
  if (m.founding) badges.push({ label: "Founding member", tone: "accent" });
  badges.push({ label: `Member since ${yearOf(m.memberSince)}`, tone: "plain" });

  // Government members link to their country's section on /government/ when there is one
  const gov = m.type === "government" ? mapGovernments.find((g) => g.name === m.hq?.country) : undefined;
  return {
    title: m.name,
    subtitle: m.hq ? `${m.hq.city}, ${m.hq.country}` : undefined,
    description: m.description,
    badges,
    link: gov
      ? { text: `${gov.name} on our government page →`, href: `/government/#${governmentAnchor(gov.name)}`, external: false }
      : memberLink(m),
  };
}

interface Point {
  layer: LayerId;
  lat: number;
  lon: number;
  place: string;
  entry: MapEntry;
  emphasis?: boolean;
}

/** Group points of one layer that land within `radius` map px of each other */
function cluster(points: Point[], radius = 4): MapMarker[] {
  const groups: { x: number; y: number; pts: Point[] }[] = [];
  for (const p of points) {
    const { x, y } = projectToMap(p.lat, p.lon);
    const g = groups.find((g) => Math.hypot(g.x - x, g.y - y) < radius);
    if (g) g.pts.push(p);
    else groups.push({ x, y, pts: [p] });
  }
  return groups.map((g, i) => {
    const first = g.pts[0];
    // place names are "City, Country" or just "City": group by the city part
    const places = [...new Set(g.pts.map((p) => p.place.split(", ")[0]))];
    return {
      id: `${first.layer}-${i}`,
      layer: first.layer,
      region: regionFor(first.lon),
      left: pct(g.x, MAP_WIDTH),
      top: pct(g.y, MAP_HEIGHT),
      x: g.x,
      y: g.y,
      nearby: [],
      place: places.length === 1 ? places[0] : places.join(" · "),
      entries: g.pts.map((p) => p.entry),
      emphasis: g.pts.some((p) => p.emphasis),
    };
  });
}

export function buildReachMap(): ReachMapData {
  const inPerson = meetupGroups.filter((g) => !g.online);
  const placed = mapMembersPlaceholder.filter((m) => m.hq);

  const meetupPoints: Point[] = inPerson.map((g) => ({
    layer: "meetups",
    lat: g.lat,
    lon: g.lon,
    place: `${g.city}, ${g.country}`,
    entry: {
      title: g.name,
      subtitle: `${g.city}, ${g.country}`,
      badges: [{ label: "Meetup group", tone: "accent" }],
      link: { text: "Join on Meetup →", href: g.url, external: true },
    },
  }));

  // Steering members get their own sub-layer; the other layers hold the rest
  const memberPoints = (type: MapMember["type"] | "steering", layer: LayerId): Point[] =>
    placed
      .filter((m) => (type === "steering" ? m.level === "Steering" : m.type === type && m.level !== "Steering"))
      .map((m) => ({
        layer,
        lat: m.hq!.lat,
        lon: m.hq!.lon,
        place: `${m.hq!.city}, ${m.hq!.country}`,
        entry: memberEntry(m),
        emphasis: m.level === "Steering",
      }));

  // Government engagement: the countries and bodies on /government/ (not members)
  const engagementPoints: Point[] = mapGovernments.map<Point>((g) => ({
      layer: "engagement",
      lat: g.lat,
      lon: g.lon,
      place: g.city,
      entry: {
        title: g.name,
        subtitle: g.city,
        description: "Policy, guidance and programmes that reference or apply GSF standards and resources.",
        badges: [{ label: "Government engagement", tone: "gold" }],
        link: { text: "See their work with GSF →", href: `/government/#${governmentAnchor(g.name)}`, external: false },
      },
      emphasis: true,
    }));
  // Government bodies that are GSF members (a subset of Members)
  const governmentPoints = memberPoints("government", "government");

  const markers = [
    ...cluster(meetupPoints, 2),
    ...cluster(memberPoints("company", "members")),
    ...cluster(memberPoints("steering", "steering")),
    ...cluster(memberPoints("academia", "academia")),
    ...cluster(governmentPoints),
    ...cluster(engagementPoints),
  ];

  const layers: MapLayer[] = [
    // Members = every member organisation; academic institutions and government bodies are subsets of them.
    // Steering members are part of Members (no key item of their own) but drawn as stars on the map.
    { id: "members", label: "Members", shape: "circle", count: mapMembersPlaceholder.length },
    { id: "steering", label: "Steering members", shape: "star", count: mapMembersPlaceholder.filter((m) => m.level === "Steering").length, parent: "members", inKey: false },
    { id: "academia", label: "Academic institutions", shape: "diamond", count: mapMembersPlaceholder.filter((m) => m.type === "academia").length, parent: "members" },
    { id: "government", label: "Government members", shape: "square", count: mapMembersPlaceholder.filter((m) => m.type === "government").length, parent: "members" },
    { id: "engagement", label: "Government engagement", shape: "square-outline", count: engagementPoints.length },
    { id: "meetups", label: "Meetup groups", shape: "pin", count: inPerson.length },
    // GSF partnerships: hidden until the data is built. To show it as a placeholder again:
    // { id: "partnerships", label: "GSF partnerships", shape: "circle", count: 15, placeholder: true },
  ];

  // Markers of different layers in the same city share one pop-up, so hovering
  // any of them shows everything there (e.g. Tokyo: a meetup group and two members)
  for (const m of markers) {
    m.nearby = markers.filter((o) => o !== m && o.layer !== m.layer && Math.hypot(o.x - m.x, o.y - m.y) < 6).map((o) => o.id);
  }

  // Zoom frame per region: fixed lat/lon bounds, projected to map px and
  // clamped to the map. Europe is dense, so it zooms in furthest.
  const regionBounds: Record<MeetupRegion, { lon: [number, number]; lat: [number, number] }> = {
    // top bounds leave headroom for meetup pins, which rise above their city
    europe: { lon: [-11, 28], lat: [37, 64] },
    americas: { lon: [-125, -55], lat: [-38, 54] },
    "asia-pacific": { lon: [70, 150], lat: [-42, 46] },
  };
  const regions = (Object.keys(regionLabels) as MeetupRegion[]).map((id) => {
    const b = regionBounds[id];
    const tl = projectToMap(b.lat[1], b.lon[0]), br = projectToMap(b.lat[0], b.lon[1]);
    const x0 = tl.x, x1 = br.x, y0 = tl.y, y1 = br.y;
    const scale = Math.min(MAP_WIDTH / (x1 - x0), VIEW_HEIGHT / (y1 - y0), 6);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
    const tx = clamp(MAP_WIDTH / 2 - cx * scale, MAP_WIDTH * (1 - scale), 0);
    // vertical: centre the box in the visible window (VIEW_HEIGHT tall), keeping the map edges outside it
    const ty = clamp(VIEW_HEIGHT / 2 - cy * scale, VIEW_HEIGHT - MAP_HEIGHT * scale, 0);
    return {
      id,
      label: regionLabels[id],
      count: markers.filter((m) => m.region === id).reduce((n, m) => n + m.entries.length, 0),
      scale: Math.round(scale * 100) / 100,
      tx: pct(tx, MAP_WIDTH),
      ty: pct(ty, MAP_HEIGHT),
    };
  });

  return {
    layers,
    markers,
    regions,
    unplacedMembers: mapMembersPlaceholder.filter((m) => !m.hq).map((m) => m.name),
    onlineGroups: meetupGroups.filter((g) => g.online).map((g) => ({ name: g.name, url: g.url })),
  };
}
