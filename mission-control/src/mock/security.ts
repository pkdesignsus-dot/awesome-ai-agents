import type { ApiKey, SecurityEvent } from "../types";

export const securityScore = 86;

export const apiKeys: ApiKey[] = [
  {
    id: "k1",
    name: "Production API Key",
    scope: "agents:read, agents:write, runs:read",
    lastUsedAgo: "3m ago",
    rotatedISO: new Date(Date.now() - 86400000 * 12).toISOString(),
    masked: "sk-ant-pro-••••••• 4f21",
  },
  {
    id: "k2",
    name: "Staging Key",
    scope: "agents:read, runs:read",
    lastUsedAgo: "2h ago",
    rotatedISO: new Date(Date.now() - 86400000 * 38).toISOString(),
    masked: "sk-ant-stg-••••••• 9c08",
  },
  {
    id: "k3",
    name: "Analytics Read-only",
    scope: "analytics:read",
    lastUsedAgo: "1d ago",
    rotatedISO: new Date(Date.now() - 86400000 * 4).toISOString(),
    masked: "sk-ant-an-••••••• 1b32",
  },
];

export const roles = [
  { id: "r1", name: "Admin", members: 4, description: "Full control" },
  { id: "r2", name: "Operator", members: 12, description: "Run and review" },
  { id: "r3", name: "Analyst", members: 8, description: "Read access + reports" },
  { id: "r4", name: "Auditor", members: 2, description: "Read audit logs" },
];

export const sessions = [
  { id: "s1", user: "Emma Taylor", device: "MacBook Pro · Safari", ip: "10.0.1.42", location: "New York, US", started: "2h ago" },
  { id: "s2", user: "Jordan Park", device: "iPad · Mobile Safari", ip: "172.21.4.10", location: "London, UK", started: "8h ago" },
  { id: "s3", user: "Riley Chen", device: "Windows · Edge", ip: "192.168.1.5", location: "Berlin, DE", started: "1d ago" },
];

export const securityEvents: SecurityEvent[] = [
  { id: "se1", type: "Key Rotated", actor: "Emma Taylor", severity: "info", message: "Rotated 'Production API Key'", ago: "12d" },
  { id: "se2", type: "Anomaly", actor: "system", severity: "warn", message: "Unusual login from new IP for Riley Chen", ago: "1d" },
  { id: "se3", type: "Permission Changed", actor: "Emma Taylor", severity: "info", message: "Granted Operator to Casey Morgan", ago: "3d" },
  { id: "se4", type: "Access Denied", actor: "system", severity: "critical", message: "Blocked unauthorized API call from 198.51.100.4", ago: "5h" },
  { id: "se5", type: "Login", actor: "Jordan Park", severity: "info", message: "Login from London, UK", ago: "8h" },
];
