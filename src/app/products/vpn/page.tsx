import type { Metadata } from "next";
import { VpnHeroSection } from "@/components/sections/VpnHeroSection";

export const metadata: Metadata = {
  title: "Netcradus VPN — Zero-Trust Encrypted Tunnel",
  description:
    "Futuristic zero-latency VPN with hardened multi-hop encrypted routing, zero-log DNS isolation, and instant edge server switching.",
};

export default function VpnProductPage() {
  return <VpnHeroSection />;
}
