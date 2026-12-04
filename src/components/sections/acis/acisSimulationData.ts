export type AcisSubsystemId =
  | "siem"
  | "threat-intel"
  | "swarm"
  | "soar"
  | "red-teaming";

export interface AcisSubsystemInfo {
  id: AcisSubsystemId;
  label: string;
  tag: string;
  role: string;
  position: [number, number, number];
  activeSteps: number[];
}

export interface SimulationStep {
  step: number;
  id: string;
  shortLabel: string;
  title: string;
  detail: string;
  subsystem: AcisSubsystemId | "perimeter" | "infra";
  tone: "threat" | "detect" | "orange" | "protected";
  tStart: number;
  tEnd: number;
}

export const ACIS_SUBSYSTEMS: Record<AcisSubsystemId, AcisSubsystemInfo> = {
  siem: {
    id: "siem",
    label: "SIEM",
    tag: "LOG INGESTION & DETECTION",
    role: "Collects distributed infrastructure logs, correlates anomalous auth spikes, and surfaces early intrusion signals.",
    position: [-2.6, 0.95, 1.85],
    activeSteps: [3, 4],
  },
  "threat-intel": {
    id: "threat-intel",
    label: "Threat Intelligence",
    tag: "IOC & CONTEXT ANALYSIS",
    role: "Matches abnormal traffic signatures against curated adversary intelligence to classify attack vectors.",
    position: [2.45, 0.95, 1.9],
    activeSteps: [4, 5],
  },
  swarm: {
    id: "swarm",
    label: "Swarm Intelligence",
    tag: "AUTONOMOUS COORDINATION HUB",
    role: "Coordinates Identity, Endpoint, and Network defence agents around a unified decision core and absorbs learning feedback.",
    position: [0, 1.55, 0],
    activeSteps: [5, 6, 10],
  },
  soar: {
    id: "soar",
    label: "SOAR",
    tag: "AUTOMATED CONTAINMENT",
    role: "Executes machine-speed containment playbooks to isolate compromised hosts and drop malicious ingress.",
    position: [2.65, 0.95, -1.75],
    activeSteps: [6, 7],
  },
  "red-teaming": {
    id: "red-teaming",
    label: "Red Teaming",
    tag: "CONTINUOUS VALIDATION",
    role: "Safely validates containment boundaries with controlled adversarial probes before confirming verified protection.",
    position: [-2.45, 0.95, -1.95],
    activeSteps: [8, 9],
  },
};

export const SUBSYSTEM_LIST: AcisSubsystemInfo[] = [
  ACIS_SUBSYSTEMS.siem,
  ACIS_SUBSYSTEMS["threat-intel"],
  ACIS_SUBSYSTEMS.swarm,
  ACIS_SUBSYSTEMS.soar,
  ACIS_SUBSYSTEMS["red-teaming"],
];

export const SIMULATION_STEPS: SimulationStep[] = [
  {
    step: 1,
    id: "ingress",
    shortLabel: "Attack Ingress",
    title: "External Attack Vector Enters Perimeter",
    detail: "Simulated red threat traffic enters from the external network gateway toward enterprise infrastructure.",
    subsystem: "perimeter",
    tone: "threat",
    tStart: 0.0,
    tEnd: 0.1,
  },
  {
    step: 2,
    id: "lateral-auth",
    shortLabel: "Anomalous Activity",
    title: "Suspicious Logins & Abnormal Data Movement",
    detail: "Anomalous credential attempts and lateral data movement propagate toward endpoint and server clusters.",
    subsystem: "infra",
    tone: "threat",
    tStart: 0.1,
    tEnd: 0.2,
  },
  {
    step: 3,
    id: "siem-detect",
    shortLabel: "SIEM Detection",
    title: "SIEM Correlates Incoming Log Streams",
    detail: "Network telemetry nodes illuminate as SIEM ingests endpoint and gateway logs to isolate the anomaly.",
    subsystem: "siem",
    tone: "detect",
    tStart: 0.2,
    tEnd: 0.31,
  },
  {
    step: 4,
    id: "threat-intel",
    shortLabel: "Threat Intel",
    title: "Threat Intelligence Classifies Signature",
    detail: "Threat Intelligence cross-references behavioural patterns and confirms malicious command-and-control traits.",
    subsystem: "threat-intel",
    tone: "orange",
    tStart: 0.31,
    tEnd: 0.42,
  },
  {
    step: 5,
    id: "swarm-agents",
    shortLabel: "Swarm Agents",
    title: "Identity, Endpoint & Network Agents Activate",
    detail: "Central Swarm Intelligence coordinates Identity, Endpoint, and Network defence agents simultaneously.",
    subsystem: "swarm",
    tone: "orange",
    tStart: 0.42,
    tEnd: 0.54,
  },
  {
    step: 6,
    id: "soar-execute",
    shortLabel: "SOAR Playbooks",
    title: "SOAR Executes Automated Containment",
    detail: "SOAR dispatches deterministic isolation and firewall policy actions across affected infrastructure.",
    subsystem: "soar",
    tone: "orange",
    tStart: 0.54,
    tEnd: 0.65,
  },
  {
    step: 7,
    id: "isolate-block",
    shortLabel: "Asset Isolated",
    title: "Compromised Asset Isolated & Ingress Blocked",
    detail: "Affected workload is quarantined inside an isolated perimeter while malicious external traffic is dropped.",
    subsystem: "soar",
    tone: "orange",
    tStart: 0.65,
    tEnd: 0.76,
  },
  {
    step: 8,
    id: "red-team-verify",
    shortLabel: "Red Team Check",
    title: "Red Teaming Validates Response Integrity",
    detail: "Controlled adversarial validation probes verify containment holds with zero lateral leakage.",
    subsystem: "red-teaming",
    tone: "detect",
    tStart: 0.76,
    tEnd: 0.85,
  },
  {
    step: 9,
    id: "protected-state",
    shortLabel: "Verified Safe",
    title: "Infrastructure Restored to Verified Protection",
    detail: "Server racks, endpoints, and network nodes transition cleanly into verified protected status.",
    subsystem: "infra",
    tone: "protected",
    tStart: 0.85,
    tEnd: 0.93,
  },
  {
    step: 10,
    id: "learning-loop",
    shortLabel: "Learning Loop",
    title: "Continuous Learning Returns to Swarm Core",
    detail: "Verified response telemetry feeds back into Swarm Intelligence and Threat Intelligence for future resilience.",
    subsystem: "swarm",
    tone: "protected",
    tStart: 0.93,
    tEnd: 1.0,
  },
];

// Key 3D spatial anchor coordinates (Isometric infrastructure deck)
export const ANCHORS = {
  externalAttacker: [-6.6, 0.12, -0.35] as [number, number, number],
  attackerLabelPos: [-6.65, 1.58, 0.1] as [number, number, number],
  externalNet: [-5.1, 0.35, -0.35] as [number, number, number],
  gateway: [-3.55, 0.28, -0.25] as [number, number, number],
  endpointCluster: [-1.45, 0.25, 2.35] as [number, number, number], // target endpoint cluster (where anomaly & isolation occur)
  serverClusterA: [1.55, 0.35, 0.35] as [number, number, number],
  serverClusterB: [0.05, 0.35, -2.55] as [number, number, number],
  siem: [-2.6, 0.35, 1.85] as [number, number, number],
  threatIntel: [2.45, 0.35, 1.9] as [number, number, number],
  swarmHub: [0, 0.45, 0] as [number, number, number],
  soar: [2.65, 0.35, -1.75] as [number, number, number],
  redTeaming: [-2.45, 0.35, -1.95] as [number, number, number],
  // Three specialized agents arranged tightly around the central Swarm Intelligence Hub
  agentIdentity: [-0.88, 0.42, -0.58] as [number, number, number],
  agentEndpoint: [-0.72, 0.42, 0.84] as [number, number, number],
  agentNetwork: [0.92, 0.42, -0.15] as [number, number, number],
};

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function getStepForProgress(p: number): SimulationStep {
  const c = clamp01(p);
  for (let i = 0; i < SIMULATION_STEPS.length; i++) {
    const s = SIMULATION_STEPS[i];
    if (c >= s.tStart && (c < s.tEnd || i === SIMULATION_STEPS.length - 1)) {
      return s;
    }
  }
  return SIMULATION_STEPS[0];
}
