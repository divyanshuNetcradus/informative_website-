import * as THREE from "three";
import { feature, mesh } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import countriesTopology from "world-atlas/countries-110m.json";

export interface NetcradusOffice {
  id: "usa" | "uk" | "india";
  isoNumeric: string;
  country: string;
  companyName: string;
  officeLabel: string;
  addressLines: string[];
  coordLabel: string;
  lat: number;
  lon: number;
  highlightProduct?: string;
  capabilities: string[];
}

export interface SceneMetadata {
  id: 1 | 2 | 3 | 4 | 5 | 6;
  code: string;
  shortLabel: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subcopy: string;
  progressTarget: number;
}

// --- Verified Netcradus Office Locations (Exact User-Specified Copy) ---

export const NETCRADUS_OFFICES: Record<"usa" | "uk" | "india", NetcradusOffice> = {
  usa: {
    id: "usa",
    isoNumeric: "840",
    country: "United States",
    companyName: "Netcradus Inc.",
    officeLabel: "USA Office",
    addressLines: [
      "8 The Green, Suite B,",
      "Dover, DE 19901,",
      "United States.",
    ],
    coordLabel: "39.1582° N, 75.5244° W",
    lat: 39.1582,
    lon: -75.5244,
    capabilities: [
      "Zero-Trust Cloud & Network Security",
      "Cross-Continental Telemetry Sync",
      "Enterprise Compliance Governance",
    ],
  },
  uk: {
    id: "uk",
    isoNumeric: "826",
    country: "United Kingdom",
    companyName: "Netcradus Ltd.",
    officeLabel: "UK Headquarters",
    addressLines: [
      "112 London Road,",
      "Leicester, LE2 0QS,",
      "England, United Kingdom.",
    ],
    coordLabel: "52.6266° N, 1.1243° W",
    lat: 52.6266,
    lon: -1.1243,
    capabilities: [
      "Autonomous Cyber Defense Architecture",
      "Enterprise Security Governance",
      "24/7 Threat Intelligence Operations",
    ],
  },
  india: {
    id: "india",
    isoNumeric: "356",
    country: "India",
    companyName: "Netcradus",
    officeLabel: "India Operations",
    addressLines: [
      "G-260, Sector 63,",
      "Noida, Uttar Pradesh, India.",
    ],
    coordLabel: "28.6279° N, 77.3812° E",
    lat: 28.6279,
    lon: 77.3812,
    highlightProduct: "ACIS™ — Autonomous Cyber Immune System",
    capabilities: [
      "SIEM & Security Intelligence",
      "Managed SOC & Net XDR Detection",
      "SOAR Automated Response & VAPT",
    ],
  },
};

export const OFFICE_LIST: NetcradusOffice[] = [
  NETCRADUS_OFFICES.usa,
  NETCRADUS_OFFICES.uk,
  NETCRADUS_OFFICES.india,
];

// --- 6 Scroll Storytelling Scenes ---

export const SCENES: SceneMetadata[] = [
  {
    id: 1,
    code: "01",
    shortLabel: "Global Network",
    eyebrow: "GLOBAL NETWORK",
    headlineLine1: "GLOBAL CYBERSECURITY PRESENCE.",
    headlineLine2: "CONNECTED ARCHITECTURE.",
    subcopy:
      "United States, United Kingdom, and India united across one resilient global cybersecurity mesh.",
    progressTarget: 0.04,
  },
  {
    id: 2,
    code: "02",
    shortLabel: "UK Office",
    eyebrow: "UK OFFICE",
    headlineLine1: "STRATEGIC COMMAND IN ",
    headlineLine2: "LEICESTER, UK.",
    subcopy:
      "Netcradus Ltd. coordinates enterprise defense governance and continuous threat intelligence from the United Kingdom.",
    progressTarget: 0.22,
  },
  {
    id: 3,
    code: "03",
    shortLabel: "UK → India",
    eyebrow: "UK → INDIA CORRIDOR",
    headlineLine1: "CONNECTING UK OPERATIONS ",
    headlineLine2: "TO INDIA ENGINEERING.",
    subcopy:
      "Scroll-synchronized intercontinental trajectory linking Leicester with our core cyber defense engineering hub in Noida.",
    progressTarget: 0.43,
  },
  {
    id: 4,
    code: "04",
    shortLabel: "India Office",
    eyebrow: "INDIA OFFICE",
    headlineLine1: "AUTONOMOUS DEFENSE AT ",
    headlineLine2: "SECTOR 63, NOIDA.",
    subcopy:
      "Home to ACIS™ (Autonomous Cyber Immune System), Managed SOC, XDR detection, and automated response engineering.",
    progressTarget: 0.63,
  },
  {
    id: 5,
    code: "05",
    shortLabel: "USA Network",
    eyebrow: "USA NETWORK",
    headlineLine1: "TRANSATLANTIC TO INDO-PACIFIC. ",
    headlineLine2: "ONE UNIFIED NETWORK.",
    subcopy:
      "Netcradus Inc. in Dover, Delaware connects seamlessly with Leicester and Noida across one protected architecture.",
    progressTarget: 0.78,
  },
  {
    id: 6,
    code: "06",
    shortLabel: "Protection",
    eyebrow: "PROTECTION",
    headlineLine1: "THREATS MAY COME FROM ANYWHERE. ",
    headlineLine2: "PROTECTION STARTS HERE.",
    subcopy:
      "Autonomous global defence uniting every regional SOC and intelligence node into one continuous shield.",
    progressTarget: 0.94,
  },
];

// --- Illustrative Threat Origins (Scene 6 visual demonstration only) ---

export const ILLUSTRATIVE_THREAT_ORIGINS: {
  lat: number;
  lon: number;
  targetId: "usa" | "uk" | "india";
  interceptT: number;
}[] = [
  { lat: 20, lon: -115, targetId: "usa", interceptT: 0.62 },
  { lat: 5, lon: -42, targetId: "usa", interceptT: 0.64 },
  { lat: 64, lon: 19, targetId: "uk", interceptT: 0.6 },
  { lat: 34, lon: 28, targetId: "uk", interceptT: 0.63 },
  { lat: 41, lon: 116, targetId: "india", interceptT: 0.64 },
  { lat: 2, lon: 104, targetId: "india", interceptT: 0.61 },
];

// --- Spherical Coordinate & Great-Circle Math ---

const DEG2RAD = Math.PI / 180;

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/**
 * Converts geographic (lat, lon) to Three.js SphereGeometry coordinates.
 * Matches SphereGeometry's default UV mapping (u = (lon+180)/360, v = (lat+90)/180).
 */
export function latLonToVec3(lat: number, lon: number, radius = 1): THREE.Vector3 {
  const phi = (90 - lat) * DEG2RAD;
  const theta = (lon + 180) * DEG2RAD;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

/**
 * Spherical linear interpolation between two unit vectors on the sphere.
 */
export function slerpUnitVec3(a: THREE.Vector3, b: THREE.Vector3, t: number): THREE.Vector3 {
  const va = a.clone().normalize();
  const vb = b.clone().normalize();
  const dot = Math.max(-1, Math.min(1, va.dot(vb)));
  const omega = Math.acos(dot);

  if (omega < 1e-5) {
    return va.lerp(vb, t).normalize();
  }

  const sinOmega = Math.sin(omega);
  const wa = Math.sin((1 - t) * omega) / sinOmega;
  const wb = Math.sin(t * omega) / sinOmega;

  return new THREE.Vector3(
    wa * va.x + wb * vb.x,
    wa * va.y + wb * vb.y,
    wa * va.z + wb * vb.z
  ).normalize();
}

/**
 * Builds a smooth 3D CatmullRomCurve3 along the Earth's curvature between two geographic coordinates.
 */
export function buildGreatCircleCurve(
  from: { lat: number; lon: number },
  to: { lat: number; lon: number },
  baseRadius = 1.004,
  peakAltitude = 0.085,
  segments = 96
): THREE.CatmullRomCurve3 {
  const start = latLonToVec3(from.lat, from.lon, 1);
  const end = latLonToVec3(to.lat, to.lon, 1);
  const pts: THREE.Vector3[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const dir = slerpUnitVec3(start, end, t);
    const r = baseRadius + peakAltitude * Math.sin(t * Math.PI);
    pts.push(dir.multiplyScalar(r));
  }

  return new THREE.CatmullRomCurve3(pts);
}

// --- Natural Earth TopoJSON Texture & 3D Border Geometry Builders ---

type WorldTopo = Topology<{
  countries: GeometryCollection<{ name?: string }>;
  land: GeometryCollection;
}>;

const worldTopo = countriesTopology as unknown as WorldTopo;

function drawGeoCoordsToCanvas(
  ctx: CanvasRenderingContext2D,
  rings: number[][][],
  w: number,
  h: number
) {
  ctx.beginPath();
  rings.forEach((ring) => {
    ring.forEach(([lon, lat], idx) => {
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
  });
}

function drawPolygonOrMultiPolygon(
  ctx: CanvasRenderingContext2D,
  geom: GeoJSON.Geometry,
  w: number,
  h: number,
  fill: string,
  stroke?: string,
  lineWidth = 1
) {
  const renderRings = (rings: number[][][]) => {
    drawGeoCoordsToCanvas(ctx, rings, w, h);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  };

  if (geom.type === "Polygon") {
    renderRings(geom.coordinates);
  } else if (geom.type === "MultiPolygon") {
    geom.coordinates.forEach((poly) => renderRings(poly));
  }
}

export interface EarthTextures {
  colorMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

/**
 * Generates high-resolution (4096x2048) procedural Earth color, roughness, and bump textures
 * using real Natural Earth 110m geography in Netcradus dark charcoal + warm cream enterprise palette.
 */
export function createEarthTextures(): EarthTextures {
  const width = 4096;
  const height = 2048;

  // 1. Color / Albedo Canvas
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext("2d")!;

  // Deep charcoal ocean gradient with restrained bathymetric tone
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#101216");
  oceanGrad.addColorStop(0.22, "#15181E");
  oceanGrad.addColorStop(0.5, "#191C23");
  oceanGrad.addColorStop(0.78, "#15181E");
  oceanGrad.addColorStop(1, "#101216");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Faint architectural graticule across dark oceans (every 15 degrees)
  ctx.strokeStyle = "rgba(245, 241, 232, 0.045)";
  ctx.lineWidth = 1;
  for (let lon = -165; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Extract Natural Earth countries & land
  const countriesFC = feature(worldTopo, worldTopo.objects.countries);
  const landGeom = feature(worldTopo, worldTopo.objects.land);

  // Subtle continental coastal shelf glow onto dark oceans
  ctx.save();
  ctx.shadowColor = "rgba(245, 241, 232, 0.22)";
  ctx.shadowBlur = 14;
  if (landGeom.type === "FeatureCollection") {
    landGeom.features.forEach((f) => {
      if (f.geometry) {
        drawPolygonOrMultiPolygon(ctx, f.geometry, width, height, "#E7E0D1");
      }
    });
  }
  ctx.restore();

  // Render all countries with warm cream fills and subtle country boundary hairlines
  const focusIds = new Set(["840", "826", "356"]);
  countriesFC.features.forEach((feat) => {
    if (!feat.geometry) return;
    const isFocus = focusIds.has(String(feat.id));
    drawPolygonOrMultiPolygon(
      ctx,
      feat.geometry,
      width,
      height,
      isFocus ? "#F5F0E4" : "#E6DFD0",
      isFocus ? "rgba(244, 119, 33, 0.72)" : "rgba(75, 72, 66, 0.42)",
      isFocus ? 2.2 : 1.0
    );
  });

  // 2. Roughness & Bump Canvas (2048x1024 for crisp performance)
  const rW = 2048;
  const rH = 1024;
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = rW;
  roughCanvas.height = rH;
  const rCtx = roughCanvas.getContext("2d")!;
  // Oceans: satin sheen (~0.42 grey)
  rCtx.fillStyle = "#6C6C6C";
  rCtx.fillRect(0, 0, rW, rH);

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = rW;
  bumpCanvas.height = rH;
  const bCtx = bumpCanvas.getContext("2d")!;
  bCtx.fillStyle = "#141414";
  bCtx.fillRect(0, 0, rW, rH);

  countriesFC.features.forEach((feat) => {
    if (!feat.geometry) return;
    // Land: matte travertine roughness (~0.84)
    drawPolygonOrMultiPolygon(rCtx, feat.geometry, rW, rH, "#D6D6D6");
    // Land: subtle raised relief bump
    drawPolygonOrMultiPolygon(bCtx, feat.geometry, rW, rH, "#C8C8C8", "#555555", 1);
  });

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { colorMap, roughnessMap, bumpMap };
}

/**
 * Builds crisp 3D spherical LineSegments for coastlines & illuminated country boundaries
 * so zoomed-in regions (UK, India, USA) stay vector-sharp at close camera distances.
 */
export function createCountryBorderGeometry(radius = 1.0018): {
  coastlinesGeo: THREE.BufferGeometry;
  bordersGeo: THREE.BufferGeometry;
} {
  const buildFromMultiLine = (multiLine: GeoJSON.MultiLineString): THREE.BufferGeometry => {
    const positions: number[] = [];
    multiLine.coordinates.forEach((line) => {
      for (let i = 0; i < line.length - 1; i++) {
        const [lonA, latA] = line[i];
        const [lonB, latB] = line[i + 1];
        // Skip antimeridian wrap artifacts
        if (Math.abs(lonA - lonB) > 120) continue;
        const pA = latLonToVec3(latA, lonA, radius);
        const pB = latLonToVec3(latB, lonB, radius);
        positions.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  };

  const landMesh = mesh(worldTopo, worldTopo.objects.land);
  const innerBordersMesh = mesh(
    worldTopo,
    worldTopo.objects.countries,
    (a, b) => a !== b
  );

  return {
    coastlinesGeo: buildFromMultiLine(landMesh),
    bordersGeo: buildFromMultiLine(innerBordersMesh),
  };
}

// --- Scroll Camera & Animation State Evaluator (Scenes 1..6) ---

export interface GlobeCameraState {
  targetDir: THREE.Vector3;
  distance: number;
  screenBiasX: number; // Shifts globe slightly left/right on desktop so floating cards sit beside it
  flightProgress: number;
  aircraftOpacity: number;
  ukPulse: number;
  indiaPulse: number;
  usaPulse: number;
  networkStrength: number;
  threatPhase: number;
  revealOpacity: number;
}

export function evaluateGlobeCamera(
  rawProgress: number,
  isCompact: boolean,
  aspect = 1.15
): GlobeCameraState {
  const p = clamp01(rawProgress);

  const globalDir = latLonToVec3(36, 1.5, 1);
  const ukDir = latLonToVec3(NETCRADUS_OFFICES.uk.lat, NETCRADUS_OFFICES.uk.lon, 1);
  const indiaDir = latLonToVec3(NETCRADUS_OFFICES.india.lat, NETCRADUS_OFFICES.india.lon, 1);
  const usaViewDir = latLonToVec3(36, -34, 1); // Highlights US network while preserving transatlantic & global mesh

  // Contain the full 3D sphere + atmospheric halo (1.085) + orbital ring (1.139) with comfortable margin
  const tanHalfFov = Math.tan((17 * Math.PI) / 180);
  const safeAspect = Math.max(aspect, 0.45);
  const fitHeightDist = 1.28 / tanHalfFov;
  const fitWidthDist = 1.3 / (tanHalfFov * safeAspect);
  const containDist = Math.max(fitHeightDist, fitWidthDist);

  // Keep the complete spherical silhouette uncropped in every stage, allowing only a gentle focus pulse
  const globalDist = Math.max(isCompact ? 4.35 : 4.28, containDist);
  const ukDist = Math.max(isCompact ? 4.18 : 4.08, containDist * 0.96);
  const midFlightDist = Math.max(isCompact ? 4.3 : 4.2, containDist);
  const indiaDist = Math.max(isCompact ? 4.18 : 4.08, containDist * 0.96);
  const usaDist = Math.max(isCompact ? 4.32 : 4.24, containDist);

  let targetDir = globalDir.clone();
  let distance = globalDist;
  const screenBiasX = 0; // Globe stays anchored symmetrically in its dedicated column

  if (p < 0.14) {
    // Scene 1: Global Network
    targetDir = globalDir;
    distance = globalDist;
  } else if (p < 0.30) {
    // Scene 2: Zoom to Leicester, United Kingdom
    const t = easeInOutCubic((p - 0.14) / 0.16);
    targetDir = slerpUnitVec3(globalDir, ukDir, t);
    distance = lerp(globalDist, ukDist, t);
  } else if (p < 0.56) {
    // Scene 3: UK -> India 3D Aircraft Flight
    const t = easeInOutCubic((p - 0.30) / 0.26);
    targetDir = slerpUnitVec3(ukDir, indiaDir, t);
    const arcLift = Math.sin(t * Math.PI);
    distance = lerp(ukDist, indiaDist, t) + arcLift * (midFlightDist - ukDist);
  } else if (p < 0.72) {
    // Scene 4: Arrive & zoom to Sector 63, Noida, India
    const t = easeInOutCubic((p - 0.56) / 0.16);
    targetDir = indiaDir;
    distance = lerp(indiaDist * 1.03, indiaDist, t);
  } else if (p < 0.85) {
    // Scene 5: Pull back out to complete Earth highlighting Dover, USA + unified network
    const t = easeInOutCubic((p - 0.72) / 0.13);
    targetDir = slerpUnitVec3(indiaDir, usaViewDir, t);
    distance = lerp(indiaDist, usaDist, t);
  } else {
    // Scene 6: Protection -> Complete Global Network
    const t = easeInOutCubic((p - 0.85) / 0.08);
    targetDir = slerpUnitVec3(usaViewDir, globalDir, t);
    distance = lerp(usaDist, globalDist, t);
  }

  const flightProgress = easeInOutCubic(clamp01((p - 0.30) / 0.26));

  // Aircraft visible poised at UK (0.20+), flying UK -> India (0.30..0.56), landing cleanly (0.56..0.61)
  const aircraftIn = clamp01((p - 0.20) / 0.06);
  const aircraftOut = clamp01((p - 0.57) / 0.05);
  const aircraftOpacity = aircraftIn * (1 - aircraftOut);

  const ukPulse = clamp01((p - 0.15) / 0.07) * (1 - clamp01((p - 0.32) / 0.06));
  const indiaPulse = clamp01((p - 0.54) / 0.06) * (1 - clamp01((p - 0.72) / 0.05));
  const usaPulse = clamp01((p - 0.74) / 0.06) * (1 - clamp01((p - 0.88) / 0.05));
  const networkStrength =
    p < 0.14 ? 0.65 : p >= 0.72 ? lerp(0.65, 1, clamp01((p - 0.72) / 0.1)) : 0.45;

  const threatPhase = clamp01((p - 0.84) / 0.09);
  const revealOpacity = 0; // Keep globe visible and anchored throughout Protection step

  return {
    targetDir,
    distance,
    screenBiasX,
    flightProgress,
    aircraftOpacity,
    ukPulse,
    indiaPulse,
    usaPulse,
    networkStrength,
    threatPhase,
    revealOpacity,
  };
}
