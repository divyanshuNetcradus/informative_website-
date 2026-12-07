export type AccessState = "Granted" | "Limited" | "Revoked";

export interface IamUserRecord {
  id: string;
  name: string;
  email: string;
  initials: string;
  avatarTone: string;
  department: string;
  role: string;
  status: AccessState;
  lastActive: string;
  mfaMethod: string;
  deviceTrust: string;
  activeSessions: number;
  recentEvents: readonly { action: string; resource: string; time: string }[];
}

export interface IamRoleRecord {
  id: string;
  name: string;
  scope: string;
  membersCount: number;
  privilegeLevel: "Standard" | "Elevated" | "Scoped";
  permissions: readonly string[];
  assignedUsers: readonly string[];
}

export interface IamPolicyRecord {
  id: string;
  name: string;
  scope: string;
  status: "Enforced" | "Review";
  lastUpdated: string;
  conditions: readonly string[];
  rules: readonly string[];
}

export interface IamActivityRecord {
  id: string;
  actor: string;
  role: string;
  resource: string;
  action: string;
  state: AccessState;
  time: string;
}

export const IAM_USERS: readonly IamUserRecord[] = [
  {
    id: "u-rahul",
    name: "Rahul Sharma",
    email: "rahul.sharma@netcradus.io",
    initials: "RS",
    avatarTone: "bg-slate-800 text-white",
    department: "Engineering",
    role: "Developer",
    status: "Granted",
    lastActive: "2m ago",
    mfaMethod: "Passkey (FIDO2)",
    deviceTrust: "Managed macOS · Compliant",
    activeSessions: 2,
    recentEvents: [
      { action: "SSO Sign-in Approved", resource: "GitHub Enterprise", time: "2m ago" },
      { action: "JIT Role Scoped", resource: "Staging Kubernetes", time: "1h ago" },
    ],
  },
  {
    id: "u-priya",
    name: "Priya Verma",
    email: "priya.verma@partner-ops.io",
    initials: "PV",
    avatarTone: "bg-blue-100 text-blue-800",
    department: "Security Ops",
    role: "Analyst",
    status: "Limited",
    lastActive: "5m ago",
    mfaMethod: "Authenticator App",
    deviceTrust: "BYOD Verified · Restricted",
    activeSessions: 1,
    recentEvents: [
      { action: "Read-Only Telemetry Granted", resource: "SIEM Console", time: "5m ago" },
      { action: "Export Action Blocked", resource: "Audit Vault", time: "38m ago" },
    ],
  },
  {
    id: "u-amit",
    name: "Amit Kumar",
    email: "amit.kumar@netcradus.io",
    initials: "AK",
    avatarTone: "bg-orange-100 text-orange-800",
    department: "Infrastructure",
    role: "Admin",
    status: "Granted",
    lastActive: "18m ago",
    mfaMethod: "Hardware Key + Approval",
    deviceTrust: "Managed Workstation · Compliant",
    activeSessions: 3,
    recentEvents: [
      { action: "Approved JIT Elevation", resource: "AWS Production IAM", time: "18m ago" },
      { action: "Policy Rule Updated", resource: "Contractor Expiration", time: "3h ago" },
    ],
  },
  {
    id: "u-ankit",
    name: "Ankit Singh",
    email: "ankit.vendor@ext-partner.com",
    initials: "AS",
    avatarTone: "bg-rose-100 text-rose-800",
    department: "Vendor Ops",
    role: "Contractor",
    status: "Revoked",
    lastActive: "12m ago",
    mfaMethod: "Unregistered Device",
    deviceTrust: "Unmanaged Host · Blocked",
    activeSessions: 0,
    recentEvents: [
      { action: "Session Token Revoked", resource: "VPN Gateway", time: "12m ago" },
      { action: "Access Attempt Denied", resource: "Finance ERP", time: "14m ago" },
    ],
  },
];

export const IAM_ROLES: readonly IamRoleRecord[] = [
  {
    id: "r-admin",
    name: "Admin",
    scope: "Global Directory & Policy Engine",
    membersCount: 6,
    privilegeLevel: "Elevated",
    permissions: [
      "Approve privileged JIT elevation requests",
      "Modify organization-wide MFA & conditional policies",
      "Execute emergency session revocation",
    ],
    assignedUsers: ["Amit Kumar", "Meera Nair", "Vikram Patel"],
  },
  {
    id: "r-developer",
    name: "Developer",
    scope: "CI/CD, Repositories & Cloud Staging",
    membersCount: 84,
    privilegeLevel: "Standard",
    permissions: [
      "SSO access to Git repositories and build runners",
      "Read-only visibility into staging telemetry",
      "Request time-bound production deploy elevation",
    ],
    assignedUsers: ["Rahul Sharma", "Neha Kulkarni", "DevOps Group"],
  },
  {
    id: "r-analyst",
    name: "Analyst",
    scope: "Security Monitoring & Audit Dashboards",
    membersCount: 28,
    privilegeLevel: "Scoped",
    permissions: [
      "Inspect identity activity timelines and SIEM alerts",
      "Trigger quarterly access certification reviews",
      "Flag suspicious sessions for containment",
    ],
    assignedUsers: ["Priya Verma", "Rohan Mehta", "SOC Tier-2"],
  },
  {
    id: "r-contractor",
    name: "Contractor",
    scope: "Scoped External Sandbox",
    membersCount: 19,
    privilegeLevel: "Scoped",
    permissions: [
      "Time-limited access to assigned project workspace",
      "Hardware MFA required on every login",
      "Blocked from billing, HR, and production vaults",
    ],
    assignedUsers: ["Ankit Singh", "Vendor Cohort B"],
  },
];

export const IAM_POLICIES: readonly IamPolicyRecord[] = [
  {
    id: "p-mfa",
    name: "Workforce Adaptive MFA",
    scope: "All Corporate Apps & SSO",
    status: "Enforced",
    lastUpdated: "Today, 09:40",
    conditions: [
      "Applies to all full-time employees and admins",
      "Triggers step-up Passkey challenge on new geolocation",
    ],
    rules: [
      "Allow SSO when device posture is Managed & Compliant",
      "Require FIDO2 or biometric proof for sensitive scopes",
    ],
  },
  {
    id: "p-jit",
    name: "Privileged JIT Approval",
    scope: "AWS Root & Production K8s",
    status: "Enforced",
    lastUpdated: "Yesterday",
    conditions: [
      "No standing admin entitlements allowed in production",
      "Peer security approval required prior to activation",
    ],
    rules: [
      "Grant 60-minute ephemeral token with session recording",
      "Auto-revoke credentials immediately upon TTL expiry",
    ],
  },
  {
    id: "p-vendor",
    name: "External Contractor Sandbox",
    scope: "Vendor Portals & Ticketing",
    status: "Enforced",
    lastUpdated: "3d ago",
    conditions: [
      "Restricted to approved contract dates and IP ranges",
      "Blocks download and bulk export endpoints",
    ],
    rules: [
      "Limit session duration to 4 hours per shift",
      "Automatically expire account at contract end date",
    ],
  },
  {
    id: "p-device",
    name: "Zero-Trust Device Quarantine",
    scope: "Global Network Edge",
    status: "Review",
    lastUpdated: "5d ago",
    conditions: [
      "Evaluates OS patch compliance and disk encryption",
      "Checks continuous posture signal before token refresh",
    ],
    rules: [
      "Block access immediately from jailbroken or unknown hosts",
      "Route remediation guidance to IT Admin queue",
    ],
  },
];

export const IAM_ACTIVITY_LOGS: readonly IamActivityRecord[] = [
  {
    id: "a-1",
    actor: "Rahul Sharma",
    role: "Developer",
    resource: "GitHub Enterprise",
    action: "SSO access granted via Passkey",
    state: "Granted",
    time: "2m ago",
  },
  {
    id: "a-2",
    actor: "Priya Verma",
    role: "Analyst",
    resource: "SIEM Telemetry",
    action: "Scoped read-only session applied",
    state: "Limited",
    time: "5m ago",
  },
  {
    id: "a-3",
    actor: "Ankit Singh",
    role: "Contractor",
    resource: "VPN Gateway",
    action: "Token revoked (unknown device posture)",
    state: "Revoked",
    time: "12m ago",
  },
  {
    id: "a-4",
    actor: "Amit Kumar",
    role: "Admin",
    resource: "AWS Production IAM",
    action: "60m JIT elevation approved",
    state: "Granted",
    time: "18m ago",
  },
];
