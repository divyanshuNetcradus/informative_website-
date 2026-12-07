import type { Metadata } from "next";
import { VaptServicesPage } from "@/components/sections/vapt-services/VaptServicesPage";

export const metadata: Metadata = {
  title: "VAPT Services | Vulnerability Assessment & Penetration Testing",
  description:
    "Authorized vulnerability assessments and penetration testing to identify, validate, prioritize, and help remediate security gaps across your digital environment.",
  keywords: [
    "VAPT services",
    "vulnerability assessment",
    "penetration testing",
    "application security testing",
    "security assessment",
    "Netcradus",
  ],
  alternates: {
    canonical: "/solutions/vapt-services",
  },
  openGraph: {
    title: "VAPT Services | Vulnerability Assessment & Penetration Testing",
    description:
      "Assess your security posture with authorized, scoped testing and actionable remediation guidance.",
    url: "/solutions/vapt-services",
    type: "website",
  },
};

export default function VaptServicesSolutionPage() {
  return <VaptServicesPage />;
}
