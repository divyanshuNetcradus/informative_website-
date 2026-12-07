import type { Metadata } from "next";
import { AiSecurityPage } from "@/components/sections/ai-security/AiSecurityPage";

export const metadata: Metadata = {
  title: "AI Security",
  description:
    "Secure AI models, data, and autonomous workflows with intelligent guardrails, behavioral analytics, data protection, and ACIS™ defense.",
};

export default function AiSecuritySolutionPage() {
  return <AiSecurityPage />;
}
