export type AcisLayerId =
  | "ai-siem"
  | "ai-soar"
  | "ai-red-teaming"
  | "threat-intelligence"
  | "swarm-intelligence";

export interface AcisLayerDefinition {
  id: AcisLayerId;
  code: string;
  name: string;
  label: string;
  eyebrow: string;
  description: string;
}

export const ACIS_LAYERS: AcisLayerDefinition[] = [
  {
    id: "ai-siem",
    code: "01",
    name: "AI SIEM",
    label: "01 – AI SIEM",
    eyebrow: "MONITORING & DETECTION",
    description:
      "Intelligent security monitoring, event correlation and detection.",
  },
  {
    id: "ai-soar",
    code: "02",
    name: "AI SOAR",
    label: "02 – AI SOAR",
    eyebrow: "ORCHESTRATION & RESPONSE",
    description:
      "Automated security orchestration, investigation and response.",
  },
  {
    id: "ai-red-teaming",
    code: "03",
    name: "AI RED TEAMING",
    label: "03 – AI RED TEAMING",
    eyebrow: "CONTINUOUS VALIDATION",
    description:
      "Continuous security validation, adversarial testing and vulnerability discovery.",
  },
  {
    id: "threat-intelligence",
    code: "04",
    name: "THREAT INTELLIGENCE",
    label: "04 – THREAT INTELLIGENCE",
    eyebrow: "CONTEXT & IDENTIFICATION",
    description:
      "Actionable threat insights, intelligence correlation and proactive threat identification.",
  },
  {
    id: "swarm-intelligence",
    code: "05",
    name: "SWARM INTELLIGENCE",
    label: "05 – SWARM INTELLIGENCE",
    eyebrow: "ADAPTIVE COORDINATION",
    description:
      "Collaborative intelligence that enables adaptive and coordinated cyber defence.",
  },
];
