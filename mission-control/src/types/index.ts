export type PageId =
  | "overview"
  | "agents"
  | "workflows"
  | "runs"
  | "knowledge"
  | "prompts"
  | "analytics"
  | "integrations"
  | "security"
  | "settings";

export type Environment = "production" | "staging" | "development";

export type AgentStatus = "online" | "running" | "idle" | "busy" | "paused";

export interface Agent {
  id: string;
  name: string;
  avatarColor: string;
  iconKey: string;
  status: AgentStatus;
  model: string;
  toolsConnected: number;
  toolKeys: string[];
  currentTask: string | null;
  queueDepth: number;
  description: string;
  permissions: "Standard Access" | "Elevated" | "Restricted";
  memoryUsedGB: number;
  memoryTotalGB: number;
  owner: string;
  capability: string;
  lastActiveISO: string;
  recentRuns: {
    id: string;
    name: string;
    status: "Succeeded" | "Failed" | "Running";
    duration: string;
    cost: number;
    time: string;
  }[];
}

export type WorkflowNodeKind =
  | "trigger"
  | "research"
  | "analyze"
  | "draft"
  | "review"
  | "publish"
  | "tool"
  | "branch";

export interface WorkflowNode {
  id: string;
  kind: WorkflowNodeKind;
  title: string;
  subtitle: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: "Draft" | "Active" | "Paused";
  nodes: WorkflowNode[];
  schedule: string;
  timezone: string;
  variables: { key: string; type: string; value?: string }[];
  retryPolicy: { retries: number; strategy: string; initialDelay: string; maxDelay: string };
  owner: string;
  approvalGates: { name: string; required: boolean; approvers: string }[];
}

export interface WorkflowRun {
  id: string;
  workflowName: string;
  trigger: string;
  status: "Success" | "Failed" | "Partial" | "Running";
  startedISO: string;
  duration: string;
  runBy: string;
}

export type RunStatus = "Success" | "Failed" | "Running";

export interface RunTraceStep {
  id: string;
  name: string;
  status: "ok" | "error" | "running" | "pending";
  durationSec: number;
  detail?: string;
  count?: number;
}

export interface ToolCall {
  id: string;
  name: string;
  endpoint?: string;
  status: "Success" | "Failed";
  durationSec: number;
}

export interface LogEntry {
  ts: string;
  level: "INFO" | "DEBUG" | "WARN" | "ERROR";
  message: string;
}

export interface Run {
  id: string;
  agent: string;
  agentIconKey: string;
  workflow: string;
  durationSec: number;
  tokens: number;
  cost: number;
  status: RunStatus;
  startedISO: string;
  steps: RunTraceStep[];
  toolCalls: ToolCall[];
  logs: LogEntry[];
  errors: { code: string; message: string; ts: string }[];
  metadata: Record<string, string | number | boolean>;
}

export interface KnowledgeCollection {
  id: string;
  name: string;
  description: string;
  primary?: boolean;
  documents: number;
  chunks: number;
  embeddingModel: string;
  freshness: string;
  status: "Synced" | "Syncing" | "Error";
  health: number;
  retrievalAccuracy: number;
  hitRate: number;
  mrr: number;
  coverage: number;
  topQueries: { q: string; count: number }[];
  lastSyncISO: string;
}

export interface KnowledgeSource {
  id: string;
  name: string;
  type: "drive" | "notion" | "slack" | "github" | "web" | "pdf";
  docs: number;
  lastSyncAgo: string;
  status: "ok" | "warn" | "error";
}

export interface SyncEvent {
  id: string;
  source: string;
  message: string;
  delta: string;
  ago: string;
  status: "ok" | "warn" | "error";
}

export interface IngestionError {
  id: string;
  source: string;
  message: string;
  detail: string;
  ago: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  version: string;
  variables: { name: string; type: string; example: string }[];
  systemInstructions: string;
  template: string;
  examples: { input: string; output: string }[];
  defaultModel: string;
  defaultTemperature: number;
  outputFormat: "Text" | "JSON" | "Markdown";
  versions: {
    version: string;
    author: string;
    note: string;
    score: number;
    publishedISO: string;
  }[];
}

export interface Integration {
  id: string;
  name: string;
  vendorKey: string;
  category: string;
  status: "Connected" | "Action Required" | "Disconnected";
  events?: number;
  lastEventAgo?: string;
  scopes?: string[];
}

export interface MCPServer {
  id: string;
  name: string;
  url: string;
  status: "Healthy" | "Degraded" | "Down";
  latencyMs: number;
  tools: number;
  lastPingAgo: string;
}

export interface SecurityEvent {
  id: string;
  type: "Login" | "Key Rotated" | "Permission Changed" | "Anomaly" | "Access Denied";
  actor: string;
  severity: "info" | "warn" | "critical";
  message: string;
  ago: string;
}

export interface ApiKey {
  id: string;
  name: string;
  scope: string;
  lastUsedAgo: string;
  rotatedISO: string;
  masked: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  level: "info" | "warn" | "critical" | "success";
  ago: string;
  read: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error" | "warning";
}

export type ModalKind =
  | "command-palette"
  | "run-workflow"
  | "review-approval"
  | "new-agent"
  | "edit-agent"
  | "assign-workflow"
  | "duplicate-agent"
  | "new-workflow"
  | "request-approval"
  | "add-step"
  | "add-source"
  | "add-integration"
  | "manage-integration"
  | "add-server"
  | "rotate-key"
  | "manage-permissions"
  | "manage-roles"
  | "configure-alerts"
  | "compare-output"
  | "publish-prompt"
  | "danger-confirm"
  | "filters";
