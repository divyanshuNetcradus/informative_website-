import type { Metadata } from "next";
import { CyberHeroPanorama } from "@/components/sections/solutions-cybersecurity/CyberHeroPanorama";
import { CyberChallengesSection } from "@/components/sections/solutions-cybersecurity/CyberChallengesSection";
import { CyberDefenseRingsSection } from "@/components/sections/solutions-cybersecurity/CyberDefenseRingsSection";
import { CyberEcosystemDiagram } from "@/components/sections/solutions-cybersecurity/CyberEcosystemDiagram";
import { CyberPostureBentoSection } from "@/components/sections/solutions-cybersecurity/CyberPostureBentoSection";
import { CyberLifecycleStepsSection } from "@/components/sections/solutions-cybersecurity/CyberLifecycleStepsSection";

export const metadata: Metadata = {
  title: "Cybersecurity Solutions — Netcradus",
  description:
    "Proactive cyber defence architecture, multi-layered network protection, and autonomous AI security operations across your enterprise.",
};

export default function CybersecuritySolutionsPage() {
  return (
    <div className="flex flex-col bg-white text-[#0B172A]">
      {/* 1. Light-First Panoramic Enterprise Security Hero */}
      <CyberHeroPanorama />

      {/* 2. Challenges Facing Every Company (3-Column Elevated Cards) */}
      <CyberChallengesSection />

      {/* 3. Layered Lines of Defence Ring Diagram + 5 Dark Navy Cards */}
      <CyberDefenseRingsSection />

      {/* 4. Integrated Security Ecosystem with AI-Powered Threat Detection */}
      <CyberEcosystemDiagram />

      {/* 5. Asymmetric Bento Cybersecurity Posture Grid */}
      <CyberPostureBentoSection />

      {/* 6. 5-Stage Connected Operational Lifecycle Track */}
      <CyberLifecycleStepsSection />
    </div>
  );
}
