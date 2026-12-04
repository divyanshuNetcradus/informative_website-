export interface DashboardKpiItem {
  id: string;
  label: string;
  value: string;
  delta: string;
  deltaTone: "neutral" | "positive" | "warning" | "critical";
}

export interface ThreatActivityPoint {
  day: string;
  events: number;
  label: string;
}

export interface ThreatDistributionSlice {
  id: string;
  label: string;
  percentage: number;
  color: string;
}

export interface EndpointRowItem {
  device: string;
  os: string;
  status: "Healthy" | "At Risk" | "Offline";
  lastSeen: string;
}

export interface TopThreatFeedItem {
  name: string;
  share: number;
  displayShare: string;
}

export const CONSOLE_SIDEBAR_ITEMS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "endpoints", label: "Endpoints" },
  { id: "detections", label: "Detections" },
  { id: "threat-intel", label: "Threat Intelligence" },
  { id: "incidents", label: "Incidents" },
  { id: "reports", label: "Reports" },
  { id: "settings", label: "Settings" },
] as const;

export const OVERVIEW_KPIS: readonly DashboardKpiItem[] = [
  {
    id: "endpoints",
    label: "Total Endpoints",
    value: "1,248",
    delta: "+12% MoM",
    deltaTone: "positive",
  },
  {
    id: "threats",
    label: "Active Threats",
    value: "23",
    delta: "-8% vs prev.",
    deltaTone: "critical",
  },
  {
    id: "incidents",
    label: "Resolved Incidents",
    value: "156",
    delta: "+14% resolved",
    deltaTone: "positive",
  },
  {
    id: "posture",
    label: "Security Posture",
    value: "98.5%",
    delta: "+0.5% score",
    deltaTone: "warning",
  },
];

export const THREAT_ACTIVITY_SERIES: readonly ThreatActivityPoint[] = [
  { day: "Mon", events: 18, label: "18 signals" },
  { day: "Tue", events: 26, label: "26 signals" },
  { day: "Wed", events: 22, label: "22 signals" },
  { day: "Thu", events: 34, label: "34 signals" },
  { day: "Fri", events: 29, label: "29 signals" },
  { day: "Sat", events: 42, label: "42 signals" },
  { day: "Sun", events: 38, label: "38 signals" },
];

export const THREAT_DISTRIBUTION: readonly ThreatDistributionSlice[] = [
  { id: "malicious", label: "Malicious", percentage: 68, color: "#F47721" },
  { id: "suspicious", label: "Suspicious", percentage: 21, color: "#F59E0B" },
  { id: "benign", label: "Benign", percentage: 11, color: "#22C55E" },
];

export const ENDPOINT_SUMMARY_CARDS = [
  { label: "Total Endpoints", value: "1,248", tone: "white" as const },
  { label: "Healthy", value: "1,116", tone: "green" as const },
  { label: "At Risk", value: "87", tone: "orange" as const },
  { label: "Offline", value: "45", tone: "muted" as const },
];

export const ENDPOINT_TABLE_ROWS: readonly EndpointRowItem[] = [
  { device: "DESKTOP-001", os: "Windows", status: "Healthy", lastSeen: "2 min ago" },
  { device: "LAPTOP-023", os: "macOS", status: "Healthy", lastSeen: "5 min ago" },
  { device: "SERVER-101", os: "Linux", status: "At Risk", lastSeen: "12 min ago" },
  { device: "DESKTOP-078", os: "Windows", status: "Healthy", lastSeen: "14 min ago" },
  { device: "LAPTOP-092", os: "Windows", status: "Offline", lastSeen: "18 min ago" },
];

export const THREAT_INTEL_METRICS = [
  { label: "Threat Feeds", value: "24" },
  { label: "IOC Indicators", value: "12.5K" },
  { label: "Intel Sources", value: "18" },
] as const;

export const TOP_THREATS_LIST: readonly TopThreatFeedItem[] = [
  { name: "Malicious IP", share: 34.2, displayShare: "34.2%" },
  { name: "Suspicious Domain", share: 28.7, displayShare: "28.7%" },
  { name: "Malware Hash", share: 22.1, displayShare: "22.1%" },
];

export interface DetectionRowItem {
  id: string;
  rule: string;
  host: string;
  severity: "Critical" | "High" | "Medium";
  action: string;
}

export const CONSOLE_DETECTIONS_ROWS: readonly DetectionRowItem[] = [
  {
    id: "DET-914",
    rule: "Unauthorized Credential Dump Attempt",
    host: "SERVER-101",
    severity: "Critical",
    action: "Process Halted",
  },
  {
    id: "DET-912",
    rule: "Suspicious Outbound C2 Beacon",
    host: "DESKTOP-001",
    severity: "High",
    action: "Connection Blocked",
  },
  {
    id: "DET-908",
    rule: "Unsigned Binary Execution from Temp",
    host: "LAPTOP-023",
    severity: "High",
    action: "File Quarantined",
  },
  {
    id: "DET-903",
    rule: "Anomalous Privilege Escalation Pattern",
    host: "DESKTOP-078",
    severity: "Medium",
    action: "Flagged for Review",
  },
];

export interface IncidentCaseItem {
  caseId: string;
  title: string;
  asset: string;
  outcome: string;
  stage: "Contained" | "Quarantined" | "Resolved";
}

export const CONSOLE_INCIDENT_CASES: readonly IncidentCaseItem[] = [
  {
    caseId: "INC-4092",
    title: "Endpoint Lateral Probe Contained",
    asset: "SERVER-101 (Linux)",
    outcome: "Host Isolated",
    stage: "Contained",
  },
  {
    caseId: "INC-4088",
    title: "Malicious Script Payload Halted",
    asset: "DESKTOP-001 (Windows)",
    outcome: "File Quarantined",
    stage: "Quarantined",
  },
  {
    caseId: "INC-4075",
    title: "Stolen Session Token Revoked",
    asset: "Identity Gateway",
    outcome: "Policy Enforced",
    stage: "Resolved",
  },
];

export interface ConsoleReportItem {
  title: string;
  scope: string;
  cadence: string;
  framework: string;
}

export const CONSOLE_REPORTS_LIST: readonly ConsoleReportItem[] = [
  {
    title: "Executive Security Posture Summary",
    scope: "Fleet health, posture trend & containment metrics",
    cadence: "Weekly",
    framework: "NIST CSF",
  },
  {
    title: "Endpoint Protection & Compliance Audit",
    scope: "OS patch verification & sensor policy adherence",
    cadence: "Monthly",
    framework: "ISO 27001",
  },
  {
    title: "Detection & Response Playbook Digest",
    scope: "Automated isolation actions & incident audit trail",
    cadence: "On-Demand",
    framework: "SOC 2",
  },
];

export interface PolicyToggleItem {
  id: string;
  title: string;
  description: string;
  defaultEnabled: boolean;
}

export const CONSOLE_POLICY_TOGGLES: readonly PolicyToggleItem[] = [
  {
    id: "auto-isolate",
    title: "Autonomous Endpoint Isolation",
    description: "Automatically isolate compromised hosts on high-confidence detections.",
    defaultEnabled: true,
  },
  {
    id: "file-quarantine",
    title: "Malicious File Auto-Quarantine",
    description: "Quarantine suspicious executables and scripts prior to persistence.",
    defaultEnabled: true,
  },
  {
    id: "behavioral-ai",
    title: "Behavioral Telemetry Correlation",
    description: "Correlate process execution trees with identity and network anomalies.",
    defaultEnabled: true,
  },
  {
    id: "threat-feed-sync",
    title: "Multi-Source Threat Feed Sync",
    description: "Continuously enrich indicators from 18 correlated intelligence feeds.",
    defaultEnabled: true,
  },
];
