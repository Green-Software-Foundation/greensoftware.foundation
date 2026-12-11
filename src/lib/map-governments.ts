import { orgAnchor } from "@/lib/utils";

/**
 * Governments shown on the homepage world map. Each links to its section on
 * /government/ (anchor = governmentAnchor(name)). Names must match the
 * `governments` array in src/pages/government/index.astro.
 *
 * G7 has no single location, so it is not pinned.
 */
export interface MapGovernment {
  name: string;
  /** Where the pin goes (usually the capital) */
  city: string;
  lat: number;
  lon: number;
}

export const mapGovernments: MapGovernment[] = [
  { name: "European Union", city: "Brussels", lat: 50.85, lon: 4.35 },
  { name: "France", city: "Paris", lat: 48.85, lon: 2.36 },
  { name: "Germany", city: "Berlin", lat: 52.52, lon: 13.4 },
  { name: "Norway", city: "Oslo", lat: 59.91, lon: 10.75 },
  { name: "Singapore", city: "Singapore", lat: 1.29, lon: 103.85 },
  { name: "Taiwan", city: "Taipei", lat: 25.03, lon: 121.56 },
  { name: "United Kingdom", city: "London", lat: 51.5, lon: -0.12 },
  { name: "United States", city: "Washington, D.C.", lat: 38.9, lon: -77.04 },
];

/** Anchor id of a government's section on /government/, e.g. "gov-united-kingdom" */
export function governmentAnchor(name: string): string {
  return orgAnchor(name).replace(/^org-/, "gov-");
}
