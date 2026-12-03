export type SolutionCategoryKey = "core" | "specialized";

export interface SolutionMenuItem {
  id: string;
  name: string;
  shortSubtitle: string;
  description: string;
  category: SolutionCategoryKey;
  categoryLabel: string;
  href: string;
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
  },
];

export const ALL_SOLUTIONS_MENU_ITEMS: SolutionMenuItem[] = [
  ...CORE_SECURITY_SERVICES,
  ...SPECIALIZED_SOLUTIONS,
];
