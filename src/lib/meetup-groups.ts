/**
 * GSF meetup groups shown on the homepage world map ("International collaboration").
 *
 * Source: https://www.meetup.com/pro/gsf/ (Meetup Pro network, 35 groups,
 * checked 2026-12-09). Meetups are not managed in Notion, so this list is
 * maintained here by hand.
 *
 * To add a group: add one entry with the group's city coordinates. The pin is
 * placed automatically using `projectToMap` below. Online-only groups set
 * `online: true` and get no pin (they are listed under the map instead).
 */

export type MeetupRegion = "europe" | "americas" | "asia-pacific";

export interface MeetupGroup {
  /** Group name as shown on Meetup */
  name: string;
  city: string;
  country: string;
  region: MeetupRegion;
  /** Latitude / longitude of the city (decimal degrees) */
  lat: number;
  lon: number;
  /** Meetup group URL */
  url: string;
  /** Online-only group: no pin on the map */
  online?: boolean;
}

export const regionLabels: Record<MeetupRegion, string> = {
  europe: "Europe",
  americas: "Americas",
  "asia-pacific": "Asia-Pacific",
};

export const meetupGroups: MeetupGroup[] = [
  // Europe
  { name: "Green Software – London", city: "London", country: "United Kingdom", region: "europe", lat: 51.5072, lon: -0.1276, url: "https://www.meetup.com/gsf-london" },
  { name: "Green Software Brighton", city: "Brighton", country: "United Kingdom", region: "europe", lat: 50.8225, lon: -0.1372, url: "https://www.meetup.com/gsf-brighton" },
  { name: "Green Software – Manchester", city: "Manchester", country: "United Kingdom", region: "europe", lat: 53.4808, lon: -2.2426, url: "https://www.meetup.com/gsf-manchester" },
  { name: "Green Software – Newcastle", city: "Newcastle", country: "United Kingdom", region: "europe", lat: 54.9783, lon: -1.6178, url: "https://www.meetup.com/gsf-newcastle" },
  { name: "Green Software – Scotland", city: "Edinburgh", country: "United Kingdom", region: "europe", lat: 55.9533, lon: -3.1883, url: "https://www.meetup.com/gsf-scotland" },
  { name: "Green Software – Northern Ireland", city: "Belfast", country: "United Kingdom", region: "europe", lat: 54.5973, lon: -5.9301, url: "https://www.meetup.com/gsf-ni" },
  { name: "Green Software Ireland", city: "Dublin", country: "Ireland", region: "europe", lat: 53.3498, lon: -6.2603, url: "https://www.meetup.com/green_software_ireland" },
  { name: "Green Software – Paris", city: "Paris", country: "France", region: "europe", lat: 48.8566, lon: 2.3522, url: "https://www.meetup.com/gsf-paris" },
  { name: "Green Software – Barcelona", city: "Barcelona", country: "Spain", region: "europe", lat: 41.3874, lon: 2.1686, url: "https://www.meetup.com/gsf-barcelona" },
  { name: "Green Software – Spain", city: "Madrid", country: "Spain", region: "europe", lat: 40.4168, lon: -3.7038, url: "https://www.meetup.com/gsf-spain" },
  { name: "Green Software – Italy", city: "Milan", country: "Italy", region: "europe", lat: 45.4642, lon: 9.19, url: "https://www.meetup.com/gsf-milan" },
  { name: "Sustainable IT Action Netherlands", city: "'s-Hertogenbosch", country: "Netherlands", region: "europe", lat: 51.6978, lon: 5.3037, url: "https://www.meetup.com/sustainable-it-action-netherlands" },
  { name: "Green Software Hamburg", city: "Hamburg", country: "Germany", region: "europe", lat: 53.5511, lon: 9.9937, url: "https://www.meetup.com/green-software-hamburg" },
  { name: "Green Coding", city: "Berlin", country: "Germany", region: "europe", lat: 52.52, lon: 13.405, url: "https://www.meetup.com/green-coding" },
  { name: "Green Software Development Frankfurt", city: "Frankfurt", country: "Germany", region: "europe", lat: 50.1109, lon: 8.6821, url: "https://www.meetup.com/green-software-development-frankfurt" },
  { name: "Green Software Development Karlsruhe", city: "Karlsruhe", country: "Germany", region: "europe", lat: 49.0069, lon: 8.4037, url: "https://www.meetup.com/green-software-development-karlsruhe" },
  { name: "Green Software Development Stuttgart", city: "Stuttgart", country: "Germany", region: "europe", lat: 48.7758, lon: 9.1829, url: "https://www.meetup.com/green-software-development-stuttgart" },
  { name: "Green Software Development Munich", city: "Munich", country: "Germany", region: "europe", lat: 48.1351, lon: 11.582, url: "https://www.meetup.com/green-software-development-munich" },
  { name: "Green Software – Copenhagen", city: "Copenhagen", country: "Denmark", region: "europe", lat: 55.6761, lon: 12.5683, url: "https://www.meetup.com/gsf-copenhagen" },
  { name: "Green Software – Oslo", city: "Oslo", country: "Norway", region: "europe", lat: 59.9139, lon: 10.7522, url: "https://www.meetup.com/gsf-oslo" },
  { name: "Green Reliable Software Budapest", city: "Budapest", country: "Hungary", region: "europe", lat: 47.4979, lon: 19.0402, url: "https://www.meetup.com/green-reliable-software-budapest" },
  { name: "Green Software – Türkiye", city: "Izmir", country: "Türkiye", region: "europe", lat: 38.4237, lon: 27.1428, url: "https://www.meetup.com/gsf-turkiye" },

  // Americas
  { name: "Green Software San Francisco Bay Area", city: "San Francisco", country: "United States", region: "americas", lat: 37.7749, lon: -122.4194, url: "https://www.meetup.com/green-software-san-francisco" },
  { name: "Green Software – Houston", city: "Houston", country: "United States", region: "americas", lat: 29.7604, lon: -95.3698, url: "https://www.meetup.com/gsf-houston" },
  { name: "Green Software – New York", city: "New York", country: "United States", region: "americas", lat: 40.7128, lon: -74.006, url: "https://www.meetup.com/gsf-newyork" },
  { name: "Green Software – Boston", city: "Boston", country: "United States", region: "americas", lat: 42.3601, lon: -71.0589, url: "https://www.meetup.com/gsf-boston" },
  { name: "Green Software – Ottawa", city: "Ottawa", country: "Canada", region: "americas", lat: 45.4215, lon: -75.6972, url: "https://www.meetup.com/gsf-canada" },
  { name: "Green Software – Colombia", city: "Bogotá", country: "Colombia", region: "americas", lat: 4.711, lon: -74.0721, url: "https://www.meetup.com/gsf-col" },
  { name: "Green Software Argentina", city: "Buenos Aires", country: "Argentina", region: "americas", lat: -34.6037, lon: -58.3816, url: "https://www.meetup.com/green-software-argentina" },

  // Asia-Pacific
  { name: "Green Software – Gurgaon, India", city: "Gurgaon", country: "India", region: "asia-pacific", lat: 28.4595, lon: 77.0266, url: "https://www.meetup.com/gsf-gurgaon" },
  { name: "Green Software – Hyderabad, India", city: "Hyderabad", country: "India", region: "asia-pacific", lat: 17.385, lon: 78.4867, url: "https://www.meetup.com/gsf-hyderabad" },
  { name: "Green Software – Bangalore, India", city: "Bangalore", country: "India", region: "asia-pacific", lat: 12.9716, lon: 77.5946, url: "https://www.meetup.com/gsf-bangalore" },
  { name: "Green Software – Tokyo", city: "Tokyo", country: "Japan", region: "asia-pacific", lat: 35.6762, lon: 139.6503, url: "https://www.meetup.com/gsf-tokyo" },
  { name: "Green Software – Melbourne", city: "Melbourne", country: "Australia", region: "asia-pacific", lat: -37.8136, lon: 144.9631, url: "https://www.meetup.com/gsf-melbourne" },

  // Online
  { name: "Green Software – Global", city: "Online", country: "", region: "europe", lat: 0, lon: 0, url: "https://www.meetup.com/gsf-global", online: true },
];

/** Size of the world map artwork (`/assets/world-map-base.svg`) in px. */
export const MAP_WIDTH = 1920;
export const MAP_HEIGHT = 1080;

/**
 * Project a latitude/longitude onto the world map artwork.
 *
 * The designer's map uses a Mercator projection. These constants were fitted
 * against the pins in the original artwork (San Francisco, Houston, Tokyo,
 * Melbourne, Gurgaon, Izmir) and are accurate to within a few pixels.
 * If the artwork is ever replaced, re-fit them.
 */
export function projectToMap(lat: number, lon: number): { x: number; y: number } {
  const x = 936.28 + 4.499 * lon;
  const y = 757.6 - 260.34 * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  return { x, y };
}
