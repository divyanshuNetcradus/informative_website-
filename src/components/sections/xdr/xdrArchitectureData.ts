export interface EndpointSourceItem {
  id: string;
  title: string;
  detail: string;
  iconKey: "laptop" | "server" | "mobile" | "network" | "identity";
}

export interface EngineStageItem {
  id: string;
  step: string;
  title: string;
  detail: string;
  iconKey: "ingestion" | "analytics" | "correlation" | "detection" | "response";
}

export interface OutcomeItem {
  id: "benign" | "malicious";
  title: string;
  action: string;
  tone: "allow" | "block";
}

export interface EnforcementActionItem {
  id: string;
  title: string;
  detail: string;
  iconKey: "block" | "isolate" | "terminate" | "quarantine" | "policy";
}

export interface ConsoleCapabilityItem {
  id: string;
  title: string;
  detail: string;
  iconKey: "visibility" | "alerts" | "analytics" | "intel" | "incidents";
}

export interface ArchitectureCapabilityChip {
  title: string;
  subtitle: string;
}

export const ENDPOINT_SOURCES: readonly EndpointSourceItem[] = [
  {
    id: "laptops-desktops",
    title: "Laptops & Desktops",
    detail: "Windows · macOS · Linux",
    iconKey: "laptop",
  },
  {
    id: "servers",
    title: "Servers",
    detail: "On-premises & Cloud Hosts",
    iconKey: "server",
  },
  {
    id: "mobile-devices",
    title: "Mobile Devices",
    detail: "Supported Managed Endpoints",
    iconKey: "mobile",
  },
  {
    id: "network-cloud",
    title: "Network & Cloud Assets",
    detail: "Network Paths & Cloud Workloads",
    iconKey: "network",
  },
  {
    id: "apps-identities",
    title: "Applications & Identities",
    detail: "Access · Sessions · Audit Logs",
    iconKey: "identity",
  },
];

export const ENGINE_STAGES: readonly EngineStageItem[] = [
  {
    id: "ingestion",
    step: "01",
    title: "Data Ingestion",
    detail: "Unified telemetry normalization across hosts, cloud, and identity streams.",
    iconKey: "ingestion",
  },
  {
    id: "analytics",
    step: "02",
    title: "AI Analytics & Behavioral Analysis",
    detail: "Detects anomalous process trees, lateral movement, and privilege drift.",
    iconKey: "analytics",
  },
  {
    id: "correlation",
    step: "03",
    title: "Threat Intelligence Correlation",
    detail: "Cross-references indicators across endpoints, network traffic, and cloud events.",
    iconKey: "correlation",
  },
  {
    id: "prioritization",
    step: "04",
    title: "Detection & Prioritization",
    detail: "Ranks verified threats by blast radius and exploit likelihood.",
    iconKey: "detection",
  },
  {
    id: "automated-response",
    step: "05",
    title: "Automated Response",
    detail: "Dispatches immediate policy decisions and orchestrated containment actions.",
    iconKey: "response",
  },
];

export const DETECTION_OUTCOMES: readonly OutcomeItem[] = [
  {
    id: "benign",
    title: "Benign Endpoints",
    action: "Allow and monitor",
    tone: "allow",
  },
  {
    id: "malicious",
    title: "Malicious Endpoints",
    action: "Detect, block and isolate",
    tone: "block",
  },
];

export const ENFORCEMENT_ACTIONS: readonly EnforcementActionItem[] = [
  {
    id: "block-endpoints",
    title: "Block Malicious Endpoints",
    detail: "Revoke compromised network paths immediately.",
    iconKey: "block",
  },
  {
    id: "isolate-devices",
    title: "Isolate Compromised Devices",
    detail: "Contain host communication while preserving forensic state.",
    iconKey: "isolate",
  },
  {
    id: "terminate-processes",
    title: "Terminate Malicious Processes",
    detail: "Halt unauthorized execution threads in real time.",
    iconKey: "terminate",
  },
  {
    id: "quarantine-files",
    title: "Quarantine Suspicious Files",
    detail: "Lock harmful payloads before persistence occurs.",
    iconKey: "quarantine",
  },
  {
    id: "enforce-policies",
    title: "Enforce Security Policies",
    detail: "Apply consistent posture controls across environments.",
    iconKey: "policy",
  },
];

export const CONSOLE_CAPABILITIES: readonly ConsoleCapabilityItem[] = [
  {
    id: "endpoint-visibility",
    title: "Endpoint visibility",
    detail: "Unified fleet inventory and health posture",
    iconKey: "visibility",
  },
  {
    id: "security-alerts",
    title: "Security alerts",
    detail: "Prioritized cross-layer threat queues",
    iconKey: "alerts",
  },
  {
    id: "detection-analytics",
    title: "Detection analytics",
    detail: "Behavioral trends and rule attribution",
    iconKey: "analytics",
  },
  {
    id: "threat-intelligence",
    title: "Threat intelligence",
    detail: "Correlated adversary context and indicators",
    iconKey: "intel",
  },
  {
    id: "incident-monitoring",
    title: "Incident monitoring",
    detail: "End-to-end containment and audit timeline",
    iconKey: "incidents",
  },
];

export const XDR_PLATFORM_CAPABILITIES: readonly ArchitectureCapabilityChip[] = [
  {
    title: "Endpoint Detection & Response",
    subtitle: "Workstations, servers & hosts",
  },
  {
    title: "Threat Intelligence Correlation",
    subtitle: "Cross-domain signal enrichment",
  },
  {
    title: "Behavioral AI Analytics",
    subtitle: "Anomaly & sequence modeling",
  },
  {
    title: "Automated Containment",
    subtitle: "Block, isolate & quarantine",
  },
];
