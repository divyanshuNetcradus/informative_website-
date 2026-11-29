export interface EcosystemCapability {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  detailPosition: string;
}

export const ECOSYSTEM_CAPABILITIES: EcosystemCapability[] = [
  {
    id: "log-management",
    number: "01",
    title: "Log Management",
    description:
      "Centralised telemetry ingestion, high-speed indexing, and forensic audit correlation across hybrid environments.",
    image: "/images/technology/cap-01-log-management.jpg",
    imageAlt:
      "Enterprise server blades and neatly routed fiber cabling inside a modern Netcradus data infrastructure facility",
    detailPosition: "object-[35%_40%]",
  },
  {
    id: "endpoint-security",
    number: "02",
    title: "Endpoint Security",
    description:
      "Autonomous host protection, kernel-level threat isolation, and real-time containment of zero-day payloads.",
    image: "/images/technology/cap-02-endpoint-security.jpg",
    imageAlt:
      "Protected enterprise laptop and mobile workstation on a warm oak and stone desk in a modern office",
    detailPosition: "object-[48%_45%]",
  },
  {
    id: "ueba",
    number: "03",
    title: "User and Entity Behaviour Analytics",
    description:
      "Continuous behavioural baselining to detect anomalous identity activity, insider threats, and lateral movement.",
    image: "/images/technology/soc-enterprise-photo.jpg",
    imageAlt:
      "Cybersecurity analysts evaluating identity and behavioural telemetry at a dual-monitor SOC workstation",
    detailPosition: "object-[38%_52%]",
  },
  {
    id: "vulnerability-management",
    number: "04",
    title: "Vulnerability Management",
    description:
      "Continuous posture assessment, exploitability prioritisation, and proactive attack-surface remediation.",
    image: "/images/technology/cap-04-vulnerability-management.jpg",
    imageAlt:
      "Security engineer inspecting vulnerability audit tables on a matte studio display in natural daylight",
    detailPosition: "object-[58%_45%]",
  },
  {
    id: "security-asset-management",
    number: "05",
    title: "Security Asset Management",
    description:
      "Real-time asset discovery, configuration integrity verification, and complete infrastructure visibility.",
    image: "/images/technology/cap-05-asset-management.jpg",
    imageAlt:
      "Clean architectural enterprise server corridor with brushed charcoal cabinets behind glass enclosures",
    detailPosition: "object-[50%_50%]",
  },
  {
    id: "soar",
    number: "06",
    title: "Security Orchestration, Automation and Response",
    description:
      "Coordinated response playbooks that automate incident triage, containment, and cross-team remediation.",
    image: "/images/technology/cap-06-soar.jpg",
    imageAlt:
      "Security operations specialists coordinating incident response workflows around a glass conference table",
    detailPosition: "object-[78%_36%]",
  },
  {
    id: "grc",
    number: "07",
    title: "Governance, Risk Management and Compliance",
    description:
      "Continuous policy enforcement, regulatory audit readiness, and executive visibility into enterprise risk.",
    image: "/images/technology/cap-07-grc.jpg",
    imageAlt:
      "Executive governance and compliance review room with audit report binders and natural morning light",
    detailPosition: "object-[26%_64%]",
  },
];
