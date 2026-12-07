import type { Metadata } from "next";
import { EnterpriseSecurityPage } from "@/components/sections/enterprise-security/EnterpriseSecurityPage";

export const metadata: Metadata = {
  title: "Enterprise Security | Governance, Risk & Compliance",
  description:
    "Unify enterprise security governance, risk visibility, workforce access, and compliance oversight across business units with Netcradus.",
  keywords: [
    "enterprise security",
    "enterprise risk management",
    "security governance",
    "compliance oversight",
    "enterprise access security",
    "Netcradus",
  ],
  alternates: {
    canonical: "/solutions/enterprise-security",
  },
  openGraph: {
    title: "Enterprise Security | Governance, Risk & Compliance",
    description:
      "Connect security ownership, risk, compliance, and response across your enterprise.",
    url: "/solutions/enterprise-security",
    type: "website",
  },
};

export default function EnterpriseSecuritySolutionPage() {
  return <EnterpriseSecurityPage />;
}
