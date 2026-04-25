import type { Workflow, WorkflowRun } from "../types";

export const workflowTemplates = [
  {
    id: "tpl_research",
    name: "Research & Brief",
    description: "Research a topic and generate a brief",
    badge: "Popular",
    iconKey: "search",
  },
  {
    id: "tpl_content",
    name: "Content Creation",
    description: "End-to-end content creation pipeline",
    iconKey: "pen",
  },
  {
    id: "tpl_data",
    name: "Data Analysis",
    description: "Analyze data and generate insights",
    iconKey: "chart",
  },
  {
    id: "tpl_incident",
    name: "Incident Response",
    description: "Triage and resolve incidents",
    badge: "New",
    iconKey: "shield",
  },
  {
    id: "tpl_report",
    name: "Report Generation",
    description: "Compile data into scheduled reports",
    iconKey: "doc",
  },
  {
    id: "tpl_lead",
    name: "Lead Enrichment",
    description: "Enrich leads from multiple sources",
    iconKey: "user",
  },
];

export const workflows: Workflow[] = [
  {
    id: "wf_market",
    name: "Market Research & Content Pipeline",
    description: "Daily market research that drafts and publishes a recap.",
    status: "Draft",
    nodes: [
      { id: "n1", kind: "trigger", title: "Trigger", subtitle: "Schedule · Daily 9:00 AM" },
      { id: "n2", kind: "research", title: "Research", subtitle: "Web Search · News + Sources" },
      { id: "n3", kind: "analyze", title: "Analyze", subtitle: "Data Analyst · Trends + Themes" },
      { id: "n4", kind: "draft", title: "Draft", subtitle: "Content Writer · Blog Draft" },
      { id: "n5", kind: "review", title: "Review", subtitle: "Approval Gate · Human Review" },
      { id: "n6", kind: "publish", title: "Publish", subtitle: "Publish · CMS + Slack" },
    ],
    schedule: "Daily at 9:00 AM",
    timezone: "America/New_York",
    variables: [
      { key: "topic", type: "String", value: "AI infrastructure" },
      { key: "audience", type: "String", value: "Enterprise" },
      { key: "tone", type: "String", value: "Authoritative" },
      { key: "language", type: "String", value: "en-US" },
      { key: "max_words", type: "Number", value: "1200" },
      { key: "sources", type: "Array", value: "[news, blogs]" },
    ],
    retryPolicy: {
      retries: 2,
      strategy: "Exponential backoff",
      initialDelay: "30s",
      maxDelay: "5m",
    },
    owner: "Emma Taylor",
    approvalGates: [
      { name: "Review", required: true, approvers: "Content Team" },
    ],
  },
  {
    id: "wf_weekly",
    name: "Weekly Performance Report",
    description: "Compile last week's KPIs and email the leadership group.",
    status: "Active",
    nodes: [
      { id: "n1", kind: "trigger", title: "Trigger", subtitle: "Schedule · Mon 8:00 AM" },
      { id: "n2", kind: "analyze", title: "Analyze", subtitle: "Data Analyst · Aggregate" },
      { id: "n3", kind: "draft", title: "Draft", subtitle: "Content Writer · Recap" },
      { id: "n4", kind: "publish", title: "Publish", subtitle: "Email · Leadership" },
    ],
    schedule: "Weekly on Monday 8:00 AM",
    timezone: "America/New_York",
    variables: [
      { key: "kpi_pack", type: "String", value: "default" },
      { key: "audience", type: "String", value: "Leadership" },
    ],
    retryPolicy: { retries: 3, strategy: "Linear", initialDelay: "1m", maxDelay: "5m" },
    owner: "Jordan Park",
    approvalGates: [],
  },
];

export const recentWorkflowRuns: WorkflowRun[] = [
  {
    id: "wfr_1",
    workflowName: "Market Research & Content Pipeline",
    trigger: "Daily Schedule",
    status: "Success",
    startedISO: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    duration: "6m 12s",
    runBy: "Emma Taylor",
  },
  {
    id: "wfr_2",
    workflowName: "Weekly Performance Report",
    trigger: "Weekly Schedule",
    status: "Success",
    startedISO: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),
    duration: "8m 45s",
    runBy: "Data Analyst",
  },
  {
    id: "wfr_3",
    workflowName: "Lead Enrichment Pipeline",
    trigger: "Manual",
    status: "Partial",
    startedISO: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    duration: "12m 33s",
    runBy: "Sales Ops",
  },
  {
    id: "wfr_4",
    workflowName: "Competitor Monitoring",
    trigger: "Event Trigger",
    status: "Failed",
    startedISO: new Date(Date.now() - 1000 * 60 * 60 * 52).toISOString(),
    duration: "2m 11s",
    runBy: "System",
  },
  {
    id: "wfr_5",
    workflowName: "Product Launch Content",
    trigger: "Manual",
    status: "Success",
    startedISO: new Date(Date.now() - 1000 * 60 * 60 * 80).toISOString(),
    duration: "5m 22s",
    runBy: "Content Writer",
  },
];

export const upcomingAutomations = [
  {
    id: "ua_1",
    name: "Daily Standup Summary",
    when: "Tomorrow, 9:00 AM",
    status: "Scheduled" as const,
  },
  {
    id: "ua_2",
    name: "Weekly Metrics Report",
    when: "Wed, 8:00 AM",
    status: "Scheduled" as const,
  },
  {
    id: "ua_3",
    name: "Content Refresh Workflow",
    when: "Wed, 11:30 AM",
    status: "Scheduled" as const,
  },
  {
    id: "ua_4",
    name: "Customer Feedback Digest",
    when: "Fri, 10:00 AM",
    status: "Scheduled" as const,
  },
];
