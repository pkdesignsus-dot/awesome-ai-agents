import type { Notification } from "../types";

export const initialNotifications: Notification[] = [
  {
    id: "n1",
    title: "Approval requested",
    message: "Market Research workflow waiting on Content Team approval.",
    level: "warn",
    ago: "2m",
    read: false,
  },
  {
    id: "n2",
    title: "Sync completed",
    message: "Knowledge base 'Product Docs' synced successfully (+243 docs).",
    level: "success",
    ago: "18m",
    read: false,
  },
  {
    id: "n3",
    title: "Run failed",
    message: "Data Analyst run timed out on run_sql_query.",
    level: "critical",
    ago: "1h",
    read: false,
  },
  {
    id: "n4",
    title: "New version published",
    message: "Prompt 'SQL Analyst' v4.1 is now active.",
    level: "info",
    ago: "3h",
    read: true,
  },
];

export const liveActivity = [
  {
    id: "a1",
    actor: "Research Agent",
    iconKey: "search",
    text: "Completed market research workflow",
    tag: "Workflow",
    ago: "2m ago",
  },
  {
    id: "a2",
    actor: "Data Analyst",
    iconKey: "chart",
    text: "Tool call: run_sql_query",
    tag: "Tool Call",
    ago: "3m ago",
  },
  {
    id: "a3",
    actor: "Content Writer",
    iconKey: "pen",
    text: "Generated blog draft v2",
    tag: "Output",
    ago: "5m ago",
  },
  {
    id: "a4",
    actor: "Security Agent",
    iconKey: "shield",
    text: "Scanned 148 files for vulnerabilities",
    tag: "Tool Call",
    ago: "7m ago",
  },
  {
    id: "a5",
    actor: "Sales Copilot",
    iconKey: "user",
    text: "Updated CRM records: 32 contacts",
    tag: "Workflow",
    ago: "9m ago",
  },
  {
    id: "a6",
    actor: "Ops Assistant",
    iconKey: "bolt",
    text: "Posted morning ops summary in #ops",
    tag: "Output",
    ago: "14m ago",
  },
];

export const alerts = [
  {
    id: "al1",
    severity: "warn" as const,
    title: "High queue depth on Data Analyst",
    detail: "Queue depth is above normal threshold (18)",
    state: "Warning" as const,
    ago: "2m",
  },
  {
    id: "al2",
    severity: "ok" as const,
    title: "Knowledge base sync completed",
    detail: "All collections are up to date",
    state: "Resolved" as const,
    ago: "1h",
  },
  {
    id: "al3",
    severity: "critical" as const,
    title: "MCP Vector Search degraded",
    detail: "Latency P95 81ms — investigating",
    state: "Critical" as const,
    ago: "12m",
  },
];
