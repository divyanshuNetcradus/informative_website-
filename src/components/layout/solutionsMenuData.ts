export type SolutionCategoryKey = "core" | "specialized";

export interface SolutionMenuItem {
  id: string;
  name: string;
  shortSubtitle: string;
  description: string;
  category: SolutionCategoryKey;
  categoryLabel: string;
  href: string;
  image?: string;
  imageAlt?: string;
}

export const CORE_SECURITY_SERVICES: SolutionMenuItem[] = [
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    shortSubtitle: "Proactive threat prevention & resilience",
    description:
      "End-to-end cyber defence, continuous posture hardening, and resilient protection across mission-critical digital infrastructure.",
    category: "core",
    categoryLabel: "Core Security Services",
    href: "/solutions/cybersecurity",
    image: "/images/solutions/cybersecurity-hero.jpg",
    imageAlt:
      "Cybersecurity operations analyst monitoring global threat telemetry and holographic defense shield displays",
  },
  {
    id: "managed-soc",
    name: "Managed SOC",
    shortSubtitle: "24/7 detection, triage & response",
    description:
      "Round-the-clock security operations, real-time threat hunting, and rapid incident containment led by dedicated analysts.",
    category: "core",
    categoryLabel: "Core Security Services",
    href: "/solutions/managed-soc",
    image: "/images/solutions/managed-soc-hero.jpg",
    imageAlt:
      "Security analyst monitoring critical infrastructure in a 24/7 Managed SOC environment",
  },
  {
    id: "identity-access-management",
    name: "Identity & Access Management",
    shortSubtitle: "Zero-trust identity & privilege control",
    description:
      "Safeguard every user, service, and session with adaptive authentication, least-privilege policies, and unified governance.",
    category: "core",
    categoryLabel: "Core Security Services",
    href: "/solutions/identity-access-management",
    image: "/images/solutions/identity-access-management-hero.jpg",
    imageAlt:
      "Netcradus smart access badge authenticating against a biometric access control terminal with Access Granted confirmation",
  },
  {
    id: "network-security",
    name: "Network Security",
    shortSubtitle: "Interconnected traffic defence",
    description:
      "Deep traffic inspection, micro-segmentation, and zero-trust perimeter security engineered for distributed networks.",
    category: "core",
    categoryLabel: "Core Security Services",
    href: "/solutions/network-security",
    image: "/images/solutions/network-security-hero.jpg",
    imageAlt:
      "Enterprise network switch hardware and high-speed patched fiber and ethernet connections",
  },
];

export const SPECIALIZED_SOLUTIONS: SolutionMenuItem[] = [
  {
    id: "cloud-security",
    name: "Cloud Security",
    shortSubtitle: "Multi-cloud workload & posture defence",
    description:
      "Continuous cloud posture management, workload protection, and runtime defence across hybrid and multi-cloud stacks.",
    category: "specialized",
    categoryLabel: "Specialized Solutions",
    href: "/solutions/cloud-security",
    image: "/images/solutions/cloud-security-hero.jpg",
    imageAlt:
      "Holographic cloud security shield protecting distributed servers, databases, and enterprise workloads",
  },
  {
    id: "ai-security",
    name: "AI Security",
    shortSubtitle: "Securing models, data & AI agents",
    description:
      "Protect enterprise AI pipelines, foundation models, and autonomous workflows from adversarial attacks and data exposure.",
    category: "specialized",
    categoryLabel: "Specialized Solutions",
    href: "/solutions/ai-security",
    image: "/images/solutions/ai-security-hero.jpg",
    imageAlt:
      "Holographic AI security operations interface displaying threat intelligence, anomaly detection, and automated response analytics",
  },
  {
    id: "enterprise-security",
    name: "Enterprise Security",
    shortSubtitle: "Unified governance at global scale",
    description:
      "Cohesive risk architecture, executive visibility, and sovereign security controls tailored for large organizations.",
    category: "specialized",
    categoryLabel: "Specialized Solutions",
    href: "/solutions/enterprise-security",
    image: "/images/solutions/enterprise-security-hero.jpg",
    imageAlt:
      "Executive cybersecurity governance hub with holographic enterprise shield, global compliance controls, and infrastructure monitoring",
  },
  {
    id: "vapt-services",
    name: "VAPT Services",
    shortSubtitle: "Continuous vulnerability scanning & testing",
    description:
      "Comprehensive vulnerability assessment and penetration testing to uncover, validate, and remediate exploitable exposures.",
    category: "specialized",
    categoryLabel: "Specialized Solutions",
    href: "/solutions/vapt-services",
    image: "/images/solutions/vapt-services-hero.jpg",
    imageAlt:
      "Security engineer running continuous vulnerability scanning and penetration testing on a holographic attack-surface radar",
  },
];

export const ALL_SOLUTIONS_MENU_ITEMS: SolutionMenuItem[] = [
  ...CORE_SECURITY_SERVICES,
  ...SPECIALIZED_SOLUTIONS,
];
