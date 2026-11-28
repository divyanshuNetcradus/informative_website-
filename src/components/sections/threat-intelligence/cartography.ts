// Editorial Cartographic Data & Multi-Scale Coordinates
// Projection: Equirectangular tailored for wide editorial framing (1200 x 600)
// Longitude [-170, 185], Latitude [80, -58]

export interface GeoPoint {
  lon: number;
  lat: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
}

export interface GlobalNode {
  id: string;
  label: string;
  region: string;
  lon: number;
  lat: number;
  x: number;
  y: number;
  isHub?: boolean;
}

export interface ThreatArc {
  id: string;
  from: string;
  to: string;
  d: string;
  duration: string;
  delay: string;
  stageThreshold: number;
}

export interface ScrollStage {
  index: number;
  id: string;
  shortLabel: string;
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  headlineTrail?: string;
  description: string;
  coordLabel: string;
  progressTarget: number;
}

const LON_MIN = -170;
const LON_SPAN = 355;
const LAT_MAX = 80;
const LAT_SPAN = 138;
export const WORLD_WIDTH = 1200;
export const WORLD_HEIGHT = 600;

export function project(lon: number, lat: number): ProjectedPoint {
  const x = Number((((lon - LON_MIN) / LON_SPAN) * WORLD_WIDTH).toFixed(2));
  const y = Number((((LAT_MAX - lat) / LAT_SPAN) * WORLD_HEIGHT).toFixed(2));
  return { x, y };
}

function ringToPath(coords: [number, number][]): string {
  if (!coords.length) return "";
  return (
    coords
      .map(([lon, lat], idx) => {
        const { x, y } = project(lon, lat);
        return `${idx === 0 ? "M" : "L"}${x} ${y}`;
      })
      .join(" ") + " Z"
  );
}

function lineToPath(coords: [number, number][]): string {
  if (!coords.length) return "";
  return coords
    .map(([lon, lat], idx) => {
      const { x, y } = project(lon, lat);
      return `${idx === 0 ? "M" : "L"}${x} ${y}`;
    })
    .join(" ");
}

// --- Curated Natural-Earth-inspired World Landmass Polygons ---

const NORTH_AMERICA: [number, number][] = [
  [-166, 65.5], [-161, 70.2], [-150, 70.6], [-137, 69.2], [-126, 69.8],
  [-112, 71.5], [-96, 73.8], [-82, 70.5], [-77, 63.2], [-65, 61.8],
  [-56, 52.2], [-60, 46.2], [-66.5, 44.8], [-70.2, 42.1], [-74.5, 39.2],
  [-75.6, 35.2], [-80.5, 31.2], [-80.1, 25.4], [-81.9, 25.3], [-82.8, 29.1],
  [-89.2, 29.8], [-97.1, 26.1], [-96.3, 19.2], [-90.5, 21.1], [-86.8, 21.2],
  [-88.2, 16.0], [-83.5, 14.5], [-83.0, 9.8], [-77.8, 8.2], [-80.2, 8.8],
  [-85.4, 10.6], [-92.2, 14.8], [-104.5, 19.0], [-110.2, 23.6], [-114.2, 31.3],
  [-117.1, 32.5], [-121.8, 36.6], [-124.4, 41.8], [-124.2, 48.2], [-129.8, 54.0],
  [-137.5, 58.6], [-149.8, 60.1], [-161.2, 55.8], [-166.0, 60.0],
];

const GREENLAND: [number, number][] = [
  [-51.5, 60.2], [-43.2, 60.1], [-36.0, 65.8], [-22.5, 70.4], [-18.5, 75.8],
  [-24.0, 78.6], [-45.0, 79.4], [-62.0, 78.8], [-71.5, 76.4], [-57.5, 72.8],
  [-53.2, 67.5],
];

const CUBA_CARIBBEAN: [number, number][] = [
  [-84.8, 21.8], [-80.0, 23.1], [-74.2, 20.3], [-76.5, 19.9], [-81.5, 21.4],
];

const SOUTH_AMERICA: [number, number][] = [
  [-77.8, 8.8], [-75.2, 10.8], [-69.8, 12.1], [-62.2, 10.4], [-52.0, 4.8],
  [-49.8, 0.8], [-41.8, -2.8], [-35.2, -5.8], [-34.9, -9.8], [-38.9, -15.2],
  [-41.0, -22.2], [-48.4, -26.5], [-53.2, -33.8], [-57.8, -37.8], [-64.8, -42.2],
  [-66.5, -47.2], [-68.8, -52.2], [-66.8, -54.8], [-72.2, -53.8], [-75.1, -46.8],
  [-73.4, -37.2], [-71.4, -29.8], [-70.2, -18.2], [-77.2, -12.1], [-81.2, -4.8],
  [-80.1, 1.4],
];

const GREAT_BRITAIN: [number, number][] = [
  [-5.2, 50.1], [-4.8, 54.2], [-5.8, 58.2], [-2.2, 58.4], [-1.9, 55.8],
  [1.6, 52.8], [1.4, 51.1], [-2.4, 50.6],
];

const IRELAND: [number, number][] = [
  [-10.1, 52.0], [-9.8, 54.4], [-6.3, 55.1], [-6.1, 52.3], [-8.4, 51.5],
];

const EUROPE: [number, number][] = [
  [-9.1, 37.1], [-9.3, 42.9], [-1.8, 43.4], [-4.5, 48.2], [2.2, 51.1],
  [8.1, 54.1], [8.3, 57.0], [10.6, 57.6], [10.4, 59.8], [5.2, 61.2],
  [11.8, 66.2], [19.8, 70.1], [28.8, 71.0], [31.5, 69.2], [27.8, 65.2],
  [21.8, 60.3], [28.2, 60.1], [24.2, 57.1], [18.8, 54.4], [13.8, 54.0],
  [23.8, 50.2], [29.2, 46.2], [28.4, 41.2], [23.6, 38.0], [20.4, 39.2],
  [18.1, 40.2], [15.6, 38.2], [12.3, 41.8], [8.8, 44.3], [4.2, 43.3],
  [-0.2, 38.8], [-5.4, 36.1],
];

const AFRICA: [number, number][] = [
  [-5.8, 35.8], [9.8, 37.2], [11.6, 33.1], [20.2, 32.3], [32.4, 31.4],
  [34.1, 27.9], [39.8, 18.2], [43.2, 12.1], [51.2, 11.9], [48.8, 4.2],
  [41.2, -1.8], [40.2, -10.8], [35.2, -19.8], [32.6, -26.2], [28.2, -33.0],
  [20.0, -34.8], [18.1, -32.8], [14.2, -22.2], [12.1, -12.0], [12.1, -5.2],
  [9.2, 4.1], [2.4, 6.2], [-7.8, 4.6], [-13.8, 9.6], [-17.4, 14.8],
  [-16.2, 21.0], [-12.8, 28.0],
];

const MADAGASCAR: [number, number][] = [
  [49.2, -12.1], [50.2, -16.2], [47.1, -25.1], [44.1, -24.8], [44.3, -17.1],
];

const EURASIA: [number, number][] = [
  [28.4, 41.2], [26.2, 40.1], [28.2, 36.4], [36.0, 36.2], [34.8, 31.2],
  [34.2, 28.0], [39.6, 20.2], [43.4, 12.8], [52.2, 15.6], [59.4, 22.4],
  [56.2, 26.2], [51.2, 25.4], [49.4, 29.8], [57.2, 26.1], [62.0, 25.1],
  [68.2, 23.8], [71.0, 28.0], [74.0, 30.5], [74.9, 32.5], [73.8, 33.8],
  [73.5, 35.8], [75.8, 36.8], [77.6, 35.5], [79.5, 34.0], [77.8, 32.5],
  [79.0, 30.8], [81.0, 28.8], [85.0, 27.5], [88.1, 27.9], [88.9, 27.4],
  [92.0, 27.8], [95.0, 29.1], [97.3, 28.1], [96.0, 27.2], [94.5, 24.8],
  [93.2, 22.8], [92.4, 24.0], [92.2, 21.8], [97.2, 16.2], [99.8, 12.1],
  [103.8, 1.4], [104.4, 9.8], [109.2, 12.4], [108.1, 20.4], [114.2, 22.3],
  [120.2, 25.1], [121.9, 31.2], [119.8, 35.8], [124.2, 39.8], [126.4, 35.0],
  [129.1, 35.2], [129.2, 40.1], [135.2, 44.2], [141.0, 52.0], [139.2, 57.8],
  [150.2, 59.8], [162.0, 59.8], [171.8, 63.8], [178.2, 66.2], [164.8, 69.8],
  [140.2, 72.2], [115.2, 74.0], [100.4, 77.2], [80.2, 73.0], [68.2, 70.0],
  [55.0, 69.0], [42.0, 67.2], [31.5, 69.2], [28.2, 60.1], [29.2, 46.2],
];

const INDIA_OUTLINE: [number, number][] = [
  [68.2, 23.8], [69.5, 22.4], [72.6, 21.5], [72.8, 19.1], [73.4, 16.0],
  [74.8, 13.0], [76.2, 10.0], [77.5, 8.1], [79.8, 10.3], [80.3, 13.1],
  [82.3, 16.9], [85.0, 19.4], [87.0, 21.5], [88.9, 21.8], [88.5, 24.5],
  [89.8, 26.1], [91.8, 26.2], [92.4, 24.0], [93.2, 22.8], [94.5, 24.8],
  [96.0, 27.2], [97.3, 28.1], [95.0, 29.1], [92.0, 27.8], [88.9, 27.4],
  [88.1, 27.9], [85.0, 27.5], [81.0, 28.8], [79.0, 30.8], [77.8, 32.5],
  [79.5, 34.0], [77.6, 35.5], [75.8, 36.8], [73.5, 35.8], [73.8, 33.8],
  [74.9, 32.5], [74.0, 30.5], [71.0, 28.0], [69.5, 26.0],
];

// Subtle internal cartographic region lines inside India (visible as we zoom into India)
const INDIA_INTERNAL_LINES: [number, number][][] = [
  // Western / Rajasthan-Gujarat-MP contour
  [[69.5, 24.6], [72.6, 24.5], [74.5, 24.0], [76.8, 25.0], [78.0, 26.8], [77.4, 28.6], [76.8, 30.2]],
  // Northern / Gangetic / UP-Bihar contour
  [[77.4, 28.6], [79.5, 27.4], [81.8, 26.8], [84.2, 25.6], [87.2, 25.1]],
  // Central / Deccan contour
  [[72.8, 20.5], [76.5, 21.2], [79.5, 21.4], [82.5, 21.6], [85.5, 21.4]],
  // Southern Peninsula contour
  [[74.5, 15.2], [77.5, 15.8], [80.2, 14.2]],
  [[76.2, 11.8], [78.2, 12.2], [80.1, 12.8]],
];

const SRI_LANKA: [number, number][] = [
  [80.0, 9.8], [81.8, 7.6], [81.2, 6.1], [79.8, 6.8], [79.9, 8.6],
];

const JAPAN_MAIN: [number, number][] = [
  [130.0, 31.5], [131.0, 33.8], [135.2, 34.5], [139.8, 35.5], [141.0, 38.2],
  [141.3, 41.1], [139.8, 40.4], [136.6, 37.0], [132.5, 35.0], [130.1, 33.5],
];

const JAPAN_NORTH: [number, number][] = [
  [140.1, 41.6], [142.1, 45.3], [145.5, 43.3], [143.0, 42.0],
];

const SUMATRA: [number, number][] = [
  [95.4, 5.5], [99.8, 3.6], [105.8, -5.8], [102.2, -4.1], [97.1, 1.9],
];

const JAVA: [number, number][] = [
  [105.6, -6.1], [114.4, -7.8], [113.8, -8.5], [106.2, -7.3],
];

const BORNEO: [number, number][] = [
  [109.4, 1.5], [115.2, 5.6], [118.8, 5.1], [117.4, -3.1], [111.5, -3.4],
];

const PHILIPPINES: [number, number][] = [
  [120.2, 18.4], [122.4, 16.0], [126.2, 8.1], [124.5, 6.2], [121.6, 12.0], [120.1, 14.5],
];

const AUSTRALIA: [number, number][] = [
  [114.0, -22.0], [122.2, -17.0], [130.4, -12.1], [136.2, -12.2], [136.1, -15.2],
  [141.2, -17.2], [142.5, -11.0], [146.2, -18.2], [153.2, -26.4], [151.1, -33.9],
  [147.4, -38.2], [140.2, -38.0], [135.2, -34.4], [129.0, -31.8], [121.2, -33.9],
  [115.1, -34.1], [114.0, -27.2],
];

const NEW_ZEALAND: [number, number][] = [
  [173.1, -35.0], [178.1, -37.6], [175.2, -41.5], [171.0, -43.2],
  [167.2, -46.1], [170.2, -41.2], [174.1, -38.1],
];

export const WORLD_LANDMASS_PATHS = [
  ringToPath(NORTH_AMERICA),
  ringToPath(GREENLAND),
  ringToPath(CUBA_CARIBBEAN),
  ringToPath(SOUTH_AMERICA),
  ringToPath(GREAT_BRITAIN),
  ringToPath(IRELAND),
  ringToPath(EUROPE),
  ringToPath(AFRICA),
  ringToPath(MADAGASCAR),
  ringToPath(EURASIA),
  ringToPath(SRI_LANKA),
  ringToPath(JAPAN_MAIN),
  ringToPath(JAPAN_NORTH),
  ringToPath(SUMATRA),
  ringToPath(JAVA),
  ringToPath(BORNEO),
  ringToPath(PHILIPPINES),
  ringToPath(AUSTRALIA),
  ringToPath(NEW_ZEALAND),
];

export const INDIA_PATH = ringToPath(INDIA_OUTLINE);
export const INDIA_INTERNAL_PATHS = INDIA_INTERNAL_LINES.map(lineToPath);

// Graticule lines for subtle editorial atlas character
export const GRATICULE_PATHS: string[] = [
  // Latitudes: 60N, 30N, 0 (Equator), 30S
  ...[-30, 0, 30, 60].map((lat) => {
    const p1 = project(-170, lat);
    const p2 = project(185, lat);
    return `M${p1.x} ${p1.y} L${p2.x} ${p2.y}`;
  }),
  // Longitudes every 45 deg
  ...[-135, -90, -45, 0, 45, 90, 135].map((lon) => {
    const p1 = project(lon, 80);
    const p2 = project(lon, -58);
    return `M${p1.x} ${p1.y} L${p2.x} ${p2.y}`;
  }),
];

// --- Global Threat & Defense Nodes ---

const RAW_NODES: Omit<GlobalNode, "x" | "y">[] = [
  { id: "noida", label: "Noida · G-260", region: "India Command", lon: 77.3812, lat: 28.6279, isHub: true },
  { id: "new-york", label: "New York", region: "North America", lon: -74.006, lat: 40.7128 },
  { id: "london", label: "London", region: "United Kingdom", lon: -0.1276, lat: 51.5072 },
  { id: "frankfurt", label: "Frankfurt", region: "Central Europe", lon: 8.6821, lat: 50.1109 },
  { id: "dubai", label: "Dubai", region: "Middle East", lon: 55.2708, lat: 25.2048 },
  { id: "singapore", label: "Singapore", region: "Southeast Asia", lon: 103.8198, lat: 1.3521 },
  { id: "tokyo", label: "Tokyo", region: "East Asia", lon: 139.6917, lat: 35.6895 },
  { id: "sao-paulo", label: "São Paulo", region: "South America", lon: -46.6333, lat: -23.5505 },
  { id: "johannesburg", label: "Johannesburg", region: "Southern Africa", lon: 28.0473, lat: -26.2041 },
  { id: "sydney", label: "Sydney", region: "Oceania", lon: 151.2093, lat: -33.8688 },
];

export const GLOBAL_NODES: GlobalNode[] = RAW_NODES.map((n) => {
  const { x, y } = project(n.lon, n.lat);
  return { ...n, x, y };
});

export const INDIA_HUB = GLOBAL_NODES.find((n) => n.id === "noida")!;

function createArc(fromId: string, toId: string, arcLift: number): string {
  const from = GLOBAL_NODES.find((n) => n.id === fromId)!;
  const to = GLOBAL_NODES.find((n) => n.id === toId)!;
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2 - arcLift;
  return `M${from.x} ${from.y} Q${mx.toFixed(2)} ${my.toFixed(2)} ${to.x} ${to.y}`;
}

export const THREAT_ARCS: ThreatArc[] = [
  { id: "ny-lon", from: "new-york", to: "london", d: createArc("new-york", "london", 42), duration: "4.6s", delay: "0s", stageThreshold: 0.08 },
  { id: "lon-fra", from: "london", to: "frankfurt", d: createArc("london", "frankfurt", 12), duration: "3.4s", delay: "0.4s", stageThreshold: 0.11 },
  { id: "fra-dxb", from: "frankfurt", to: "dubai", d: createArc("frankfurt", "dubai", 28), duration: "4.2s", delay: "0.7s", stageThreshold: 0.14 },
  { id: "dxb-noida", from: "dubai", to: "noida", d: createArc("dubai", "noida", 22), duration: "3.2s", delay: "0.2s", stageThreshold: 0.18 },
  { id: "tok-sg", from: "tokyo", to: "singapore", d: createArc("tokyo", "singapore", 24), duration: "3.8s", delay: "0.5s", stageThreshold: 0.12 },
  { id: "sg-noida", from: "singapore", to: "noida", d: createArc("singapore", "noida", 30), duration: "3.5s", delay: "0.9s", stageThreshold: 0.19 },
  { id: "sao-jhb", from: "sao-paulo", to: "johannesburg", d: createArc("sao-paulo", "johannesburg", -34), duration: "4.8s", delay: "1.1s", stageThreshold: 0.15 },
  { id: "jhb-noida", from: "johannesburg", to: "noida", d: createArc("johannesburg", "noida", 38), duration: "4.5s", delay: "0.3s", stageThreshold: 0.21 },
  { id: "syd-sg", from: "sydney", to: "singapore", d: createArc("sydney", "singapore", 28), duration: "4.0s", delay: "1.3s", stageThreshold: 0.16 },
  { id: "fra-noida", from: "frankfurt", to: "noida", d: createArc("frankfurt", "noida", 48), duration: "4.1s", delay: "0.6s", stageThreshold: 0.22 },
];

// --- India Regional Labels (visible during Stage 3) ---
export const INDIA_CITIES = [
  { name: "New Delhi / NCR", ...project(77.21, 28.61), isPrimary: true },
  { name: "Mumbai", ...project(72.88, 19.08), isPrimary: false },
  { name: "Bengaluru", ...project(77.59, 12.97), isPrimary: false },
  { name: "Hyderabad", ...project(78.48, 17.38), isPrimary: false },
];

// --- Camera ViewBoxes for Multi-Scale Zoom ---
// Layer A: World SVG (1200x600 coordinate space, Noida at 836.22, 223.36)
export interface ViewBoxRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

// World -> India -> Northern India/NCR (centered smoothly onto Noida)
export const WORLD_VIEWBOX_FULL: ViewBoxRect = { x: 0, y: 0, w: 1200, h: 600 };
export const WORLD_VIEWBOX_INDIA: ViewBoxRect = { x: 742, y: 170, w: 210, h: 145 };
export const WORLD_VIEWBOX_NCR: ViewBoxRect = { x: 822.22, y: 214.36, w: 28, h: 18 };

// Layer B: Noida -> Sector 63 -> G Block & G-260 (1000x600 space, G-260 centered at 500, 300)
export const LOCAL_VIEWBOX_NOIDA: ViewBoxRect = { x: 0, y: 0, w: 1000, h: 600 };
export const LOCAL_VIEWBOX_SECTOR63: ViewBoxRect = { x: 265, y: 159, w: 470, h: 282 };
export const LOCAL_VIEWBOX_G260: ViewBoxRect = { x: 390, y: 234, w: 220, h: 132 };

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function interpolateViewBox(from: ViewBoxRect, to: ViewBoxRect, t: number): ViewBoxRect {
  const e = easeInOutCubic(t);
  return {
    x: lerp(from.x, to.x, e),
    y: lerp(from.y, to.y, e),
    w: lerp(from.w, to.w, e),
    h: lerp(from.h, to.h, e),
  };
}

export function formatViewBox(vb: ViewBoxRect): string {
  return `${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}`;
}

// --- Sector 63 & G Block Architectural Geometry (centered around G-260 at 500, 300) ---

export const SECTOR_63_BLOCKS = [
  { id: "A", label: "A BLOCK", x: 330, y: 195, w: 68, h: 42 },
  { id: "B", label: "B BLOCK", x: 408, y: 195, w: 72, h: 42 },
  { id: "C", label: "C BLOCK", x: 490, y: 195, w: 78, h: 42 },
  { id: "D", label: "D BLOCK", x: 578, y: 195, w: 74, h: 42 },
  { id: "E", label: "E BLOCK", x: 330, y: 248, w: 68, h: 46 },
  { id: "F", label: "F BLOCK", x: 408, y: 248, w: 72, h: 46 },
  { id: "H", label: "H BLOCK", x: 578, y: 248, w: 74, h: 112 },
  { id: "I", label: "C-WEST", x: 330, y: 304, w: 150, h: 56 },
];

// G Block sits at x: 488..568, y: 248..360, with individual plots around G-260 at (500, 300)
export const G_BLOCK_BOUNDS = { x: 488, y: 248, w: 80, h: 112 };

export const G_BLOCK_PLOTS = [
  { id: "G-252", x: 492, y: 254, w: 21, h: 16 },
  { id: "G-254", x: 517, y: 254, w: 21, h: 16 },
  { id: "G-256", x: 542, y: 254, w: 21, h: 16 },
  { id: "G-258", x: 492, y: 274, w: 21, h: 16 },
  // G-260 centered precisely around (500, 300) -> x: 490..510, y: 292..308
  { id: "G-260", x: 490, y: 292, w: 20, h: 16, isTarget: true },
  { id: "G-262", x: 517, y: 274, w: 21, h: 16 },
  { id: "G-264", x: 542, y: 274, w: 21, h: 16 },
  { id: "G-266", x: 517, y: 294, w: 21, h: 16 },
  { id: "G-268", x: 542, y: 294, w: 21, h: 16 },
  { id: "G-270", x: 492, y: 316, w: 21, h: 16 },
  { id: "G-272", x: 517, y: 316, w: 21, h: 16 },
  { id: "G-274", x: 542, y: 316, w: 21, h: 16 },
  { id: "G-276", x: 492, y: 336, w: 32, h: 18 },
  { id: "G-278", x: 530, y: 336, w: 33, h: 18 },
];

// --- Seven Scroll Story Stages ---

export const SCROLL_STAGES: ScrollStage[] = [
  {
    index: 0,
    id: "world",
    shortLabel: "Global",
    eyebrow: "01 · GLOBAL THREAT LANDSCAPE",
    headlineLead: "Every border. Every network. ",
    headlineAccent: "One vantage point.",
    description:
      "A calm, panoramic view of global enterprise infrastructure and cross-continental telemetry corridors.",
    coordLabel: "GLOBAL MESH · 5 CONTINENTS",
    progressTarget: 0.04,
  },
  {
    index: 1,
    id: "connections",
    shortLabel: "Corridors",
    eyebrow: "02 · AUTONOMOUS CORRELATION",
    headlineLead: "Tracing threat movement across ",
    headlineAccent: "global corridors.",
    description:
      "Thin intelligence vectors trace emerging anomalies across regions before they reach critical systems.",
    coordLabel: "10 ACTIVE TELEMETRY ARCS",
    progressTarget: 0.21,
  },
  {
    index: 2,
    id: "india",
    shortLabel: "India",
    eyebrow: "03 · REGIONAL CONVERGENCE",
    headlineLead: "Global intelligence, converging on ",
    headlineAccent: "India.",
    description:
      "Planetary threat signals resolve into sovereign enterprise defense operations across the Indian subcontinent.",
    coordLabel: "INDIA · 20.5937° N, 78.9629° E",
    progressTarget: 0.39,
  },
  {
    index: 3,
    id: "noida",
    shortLabel: "Noida",
    eyebrow: "04 · NATIONAL CAPITAL REGION",
    headlineLead: "Precision security engineering, anchored in ",
    headlineAccent: "Noida.",
    description:
      "Connecting global threat observability directly to round-the-clock operational command in Delhi NCR.",
    coordLabel: "NOIDA · UTTAR PRADESH",
    progressTarget: 0.56,
  },
  {
    index: 4,
    id: "sector-63",
    shortLabel: "Sector 63",
    eyebrow: "05 · TECHNOLOGY CORRIDOR",
    headlineLead: "Focusing into ",
    headlineAccent: "Sector 63.",
    description:
      "Inside Noida's dedicated enterprise technology district, where autonomous detection meets engineering rigor.",
    coordLabel: "SECTOR 63 · NOIDA",
    progressTarget: 0.70,
  },
  {
    index: 5,
    id: "g-260",
    shortLabel: "G-260",
    eyebrow: "06 · COMMAND HEADQUARTERS",
    headlineLead: "Netcradus Command: ",
    headlineAccent: "G Block, G-260.",
    description:
      "G-260, G Block, Sector 63, Noida — the operational center behind our autonomous cybersecurity ecosystem.",
    coordLabel: "G-260 · G BLOCK · 28.6279° N, 77.3812° E",
    progressTarget: 0.82,
  },
  {
    index: 6,
    id: "reveal",
    shortLabel: "Netcradus",
    eyebrow: "07 · NETCRADUS",
    headlineLead: "THREATS MAY COME FROM ANYWHERE. ",
    headlineAccent: "PROTECTION STARTS HERE.",
    description: "Cybersecurity for the Digital Era.",
    coordLabel: "G-260 · SECTOR 63 · NOIDA · INDIA",
    progressTarget: 0.96,
  },
];
