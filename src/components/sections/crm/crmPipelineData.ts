export type PipelineAccent = "orange" | "blue" | "green";

export interface CrmPipelineStage {
  id: string;
  stageNumber: string;
  category: string;
  title: string;
  description: string;
  benefits: [string, string, string];
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  accent: PipelineAccent;
}

export const CRM_PIPELINE_STAGES: CrmPipelineStage[] = [
  {
    id: "lead-management",
    stageNumber: "01",
    category: "Lead Management",
    title: "Capture & Qualify Every Sales Lead",
    description:
      "Track inbound and outbound prospects from initial inquiry to active proposal with unified pipeline filters, ownership assignments, and source clarity.",
    benefits: [
      "Search leads by stage, creation window, assignee, or pipeline status",
      "Launch proposals or update deal progress directly from each lead row",
      "Import, export, and bulk-filter prospect lists without switching tools",
    ],
    ctaLabel: "Request Leads Walkthrough",
    ctaHref: "/contact?product=crm&stage=leads",
    imageSrc: "/images/crm/pipeline/leads-pipeline.jpg",
    imageAlt:
      "Netcradus CRM Leads Pipeline interface showing lead search, stage filters, assignees, and proposal actions",
    accent: "orange",
  },
  {
    id: "sales-pipeline",
    stageNumber: "02",
    category: "Sales Pipeline",
    title: "Monitor Deals, Contacts & Revenue Velocity",
    description:
      "Bring assigned contacts, open deals, total pipeline value, and won revenue into one real-time workspace tailored for fast-moving sales teams.",
    benefits: [
      "Track assigned contacts, active opportunities, and closed deals at a glance",
      "Capture personal Quick Memos and action tasks right inside your dashboard",
      "Review won-deal revenue trends alongside upcoming sales activity",
    ],
    ctaLabel: "Explore Sales Workspace",
    ctaHref: "/contact?product=crm&stage=sales",
    imageSrc: "/images/crm/pipeline/sales-dashboard.jpg",
    imageAlt:
      "Netcradus CRM Sales Dashboard displaying contact counts, deal metrics, Quick Memo workspace, and revenue trends",
    accent: "blue",
  },
  {
    id: "digital-marketing",
    stageNumber: "03",
    category: "Digital Marketing",
    title: "Synchronize Internal & Live Ad Campaigns",
    description:
      "Plan, budget, and track multi-channel CRM marketing initiatives alongside synchronized Meta and LinkedIn live ad campaigns from a single hub.",
    benefits: [
      "Monitor active internal CRM campaigns and budget utilization cleanly",
      "Sync external Meta and LinkedIn ad campaigns with approval visibility",
      "Search across campaign channels, spend limits, and live schedules",
    ],
    ctaLabel: "See Campaign Tools",
    ctaHref: "/contact?product=crm&stage=marketing",
    imageSrc: "/images/crm/pipeline/marketing-campaigns.jpg",
    imageAlt:
      "Netcradus CRM Marketing Campaigns screen showing campaign budgets, approval statuses, and Meta/LinkedIn sync",
    accent: "green",
  },
  {
    id: "task-attendance",
    stageNumber: "04",
    category: "Task & Attendance",
    title: "Real-Time Workforce Attendance & Presence",
    description:
      "Gain live operational clarity across total headcount, daily punch-ins, late arrivals, leave requests, and attendance correction queues.",
    benefits: [
      "Track present employees, punch-in timestamps, duration, and overtime",
      "Review and approve pending employee leaves and correction requests fast",
      "Filter attendance logs by date range or department in seconds",
    ],
    ctaLabel: "Explore Workforce Control",
    ctaHref: "/contact?product=crm&stage=attendance",
    imageSrc: "/images/crm/pipeline/team-attendance.jpg",
    imageAlt:
      "Netcradus CRM Team Attendance view showing live employee counts, punch-in logs, pending leaves, and filters",
    accent: "orange",
  },
  {
    id: "compliance-security",
    stageNumber: "05",
    category: "Compliance & Security",
    title: "Govern Frameworks & Audit Readiness",
    description:
      "Continuously oversee enterprise compliance posture across GDPR, ICO / UK GDPR, ISO/IEC 42001, SOC 2 Type II, CERT-In, ISO/IEC 27001, and DPDP.",
    benefits: [
      "Monitor percentage readiness targets for every regulatory standard",
      "Map accountability cleanly across Legal, Security, IT, and Operations teams",
      "Create and maintain custom governance frameworks inside your CRM",
    ],
    ctaLabel: "Review Compliance Suite",
    ctaHref: "/contact?product=crm&stage=compliance",
    imageSrc: "/images/crm/pipeline/compliance-governance.jpg",
    imageAlt:
      "Netcradus CRM Compliance & Governance page showing GDPR, SOC 2 Type II, ISO/IEC 27001, and CERT-In framework cards",
    accent: "blue",
  },
  {
    id: "it-engineering-delivery",
    stageNumber: "06",
    category: "Engineering & Delivery",
    title: "Keep Technical Projects & Sprints on Track",
    description:
      "Connect sales commitments to delivery execution with live project tracking, workflow columns, overdue risk indicators, and board load analytics.",
    benefits: [
      "Track live project counts, workflow stages, and average completion",
      "Identify overdue deliverables early before client timelines slip",
      "Customize Kanban columns and inspect load distribution per stage",
    ],
    ctaLabel: "Explore Delivery Boards",
    ctaHref: "/contact?product=crm&stage=engineering",
    imageSrc: "/images/crm/pipeline/engineering-dashboard.jpg",
    imageAlt:
      "Netcradus CRM IT & Engineering Dashboard displaying live projects, workflow columns, and delivery stage metrics",
    accent: "green",
  },
];
