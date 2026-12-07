import type { Metadata } from "next";
import { CloudSecurityPage } from "@/components/sections/cloud-security/CloudSecurityPage";

export const metadata: Metadata = {
  title: "Cloud Security Solution",
  description:
    "Continuous cloud posture management, workload protection, and runtime defence across hybrid and multi-cloud stacks.",
};

export default function CloudSecuritySolutionPage() {
  return <CloudSecurityPage />;
}
