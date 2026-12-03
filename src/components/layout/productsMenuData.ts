export interface EcosystemProduct {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    id: "acis",
    name: "ACIS",
    subtitle: "Autonomous Cyber Immune System",
    description:
      "An intelligent autonomous cybersecurity platform designed to detect, analyse and respond to cyber threats.",
    image: "/images/products/acis.jpg",
    imageAlt: "ACIS Autonomous Cyber Immune System shield visualization",
    href: "/products/acis",
  },
  {
    id: "xdr",
    name: "XDR",
    subtitle: "Extended Detection & Response",
    description:
      "Unified cross-layer threat correlation across endpoints, networks, and cloud workloads in real time.",
    image: "/images/products/xdr.jpg",
    imageAlt: "XDR Extended Detection and Response telemetry visualization",
    href: "/products/xdr",
  },
  {
    id: "vpn",
    name: "VPN",
    subtitle: "Virtual Private Network",
    description:
      "Zero-trust encrypted network tunnels safeguarding distributed workforces and global enterprise infrastructure.",
    image: "/images/products/vpn.jpg",
    imageAlt: "Netcradus Enterprise VPN encrypted network infrastructure",
    href: "/products/vpn",
  },
  {
    id: "crm",
    name: "CRM",
    subtitle: "Customer Relationship Management",
    description:
      "Enterprise-grade client relationship intelligence built with security, compliance, and auditability at its core.",
    image: "/images/products/crm.jpg",
    imageAlt: "Netcradus CRM enterprise analytics dashboard",
    href: "/products/crm",
  },
  {
    id: "netcradus-central",
    name: "Netcradus Central",
    subtitle: "Centralised Security Management",
    description:
      "A single unified command console orchestrating telemetry, policy enforcement, and posture governance across every module.",
    image: "/images/products/central.jpg",
    imageAlt: "Netcradus Central unified security ecosystem hub",
    href: "/products/netcradus-central",
  },
  {
    id: "netcrad",
    name: "Netcrad",
    subtitle: "Netcradus Product Ecosystem",
    description:
      "Modular security engineering core uniting hardware resilience, sovereign telemetry, and rapid enterprise deployment.",
    image: "/images/products/netcrad.jpg",
    imageAlt: "Netcrad modular security core visualization",
    href: "/products/netcrad",
  },
];
