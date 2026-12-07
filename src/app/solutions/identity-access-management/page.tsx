import type { Metadata } from "next";
import { IamHeroSection } from "@/components/sections/solutions-iam/IamHeroSection";
import { IamAccessFlowSection } from "@/components/sections/solutions-iam/IamAccessFlowSection";
import { IamConsoleSection } from "@/components/sections/solutions-iam/IamConsoleSection";
import { IamTeamAccessSection } from "@/components/sections/solutions-iam/IamTeamAccessSection";
import { IamOutcomesSection } from "@/components/sections/solutions-iam/IamOutcomesSection";
import { IamClosingCtaSection } from "@/components/sections/solutions-iam/IamClosingCtaSection";

export const metadata: Metadata = {
  title: "Identity & Access Management (IAM) — Netcradus",
  description:
    "Manage workforce and privileged access with role-based policies, adaptive authentication, and centralized visibility across every identity.",
};

export default function IdentityAccessManagementSolutionPage() {
  return (
    <div className="flex flex-col bg-[#F5F7FA] text-[#171B26] font-inter">
      <IamHeroSection />
      <IamAccessFlowSection />
      <IamConsoleSection />
      <IamTeamAccessSection />
      <IamOutcomesSection />
      <IamClosingCtaSection />
    </div>
  );
}
