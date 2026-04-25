import { create } from "zustand";
import type {
  Environment,
  ModalKind,
  Notification,
  PageId,
  ToastMessage,
} from "../types";
import { agents as seedAgents } from "../mock/agents";
import { collections as seedCollections } from "../mock/knowledge";
import { initialNotifications, alerts as seedAlerts } from "../mock/notifications";
import { workflows as seedWorkflows } from "../mock/workflows";
import { runs as seedRuns } from "../mock/runs";
import { promptTemplates } from "../mock/prompts";
import type { Agent, KnowledgeCollection, Workflow, Run, PromptTemplate } from "../types";

type ModalPayload = Record<string, unknown> | undefined;

interface OpenModal {
  kind: ModalKind;
  payload?: ModalPayload;
}

interface ConfirmDialog {
  title: string;
  description?: string;
  confirmLabel?: string;
  variant?: "default" | "danger";
  resolve: (value: boolean) => void;
}

interface AppState {
  page: PageId;
  workspace: string;
  environment: Environment;
  theme: "midnight" | "obsidian" | "aurora";
  searchQuery: string;

  agents: Agent[];
  collections: KnowledgeCollection[];
  workflows: Workflow[];
  runs: Run[];
  prompts: PromptTemplate[];

  selectedAgentId: string | null;
  selectedCollectionId: string;
  selectedWorkflowId: string;
  selectedRunId: string;
  selectedPromptId: string;
  selectedNodeId: string | null;

  notifications: Notification[];
  alerts: typeof seedAlerts;
  toasts: ToastMessage[];

  modal: OpenModal | null;
  drawer: { id: string; payload?: ModalPayload } | null;
  confirmDialog: ConfirmDialog | null;

  agentInspectorOpen: boolean;
  workflowInspectorOpen: boolean;

  setPage: (p: PageId) => void;
  setWorkspace: (w: string) => void;
  setEnvironment: (e: Environment) => void;
  setSearchQuery: (q: string) => void;

  selectAgent: (id: string | null) => void;
  selectCollection: (id: string) => void;
  selectWorkflow: (id: string) => void;
  selectRun: (id: string) => void;
  selectPrompt: (id: string) => void;
  selectNode: (id: string | null) => void;

  setAgentStatus: (id: string, status: Agent["status"]) => void;
  duplicateAgent: (id: string) => Agent | null;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  addAgent: (agent: Agent) => void;

  markAllNotificationsRead: () => void;
  dismissNotification: (id: string) => void;
  dismissAlert: (id: string) => void;

  pushToast: (t: Omit<ToastMessage, "id"> & Partial<Pick<ToastMessage, "id">>) => void;
  removeToast: (id: string) => void;

  openModal: (kind: ModalKind, payload?: ModalPayload) => void;
  closeModal: () => void;

  openDrawer: (id: string, payload?: ModalPayload) => void;
  closeDrawer: () => void;

  confirm: (
    opts: Omit<ConfirmDialog, "resolve">,
  ) => Promise<boolean>;
  resolveConfirm: (value: boolean) => void;

  setAgentInspectorOpen: (v: boolean) => void;
  setWorkflowInspectorOpen: (v: boolean) => void;
}

let toastSeq = 0;

export const useApp = create<AppState>((set, get) => ({
  page: "overview",
  workspace: "Acme AI Workspace",
  environment: "production",
  theme: "midnight",
  searchQuery: "",

  agents: seedAgents,
  collections: seedCollections,
  workflows: seedWorkflows,
  runs: seedRuns,
  prompts: promptTemplates,

  selectedAgentId: seedAgents[0].id,
  selectedCollectionId: seedCollections[0].id,
  selectedWorkflowId: seedWorkflows[0].id,
  selectedRunId: seedRuns[0].id,
  selectedPromptId: promptTemplates[0].id,
  selectedNodeId: null,

  notifications: initialNotifications,
  alerts: seedAlerts,
  toasts: [],

  modal: null,
  drawer: null,
  confirmDialog: null,

  agentInspectorOpen: true,
  workflowInspectorOpen: true,

  setPage: (p) => set({ page: p }),
  setWorkspace: (w) => set({ workspace: w }),
  setEnvironment: (e) => set({ environment: e }),
  setSearchQuery: (q) => set({ searchQuery: q }),

  selectAgent: (id) => set({ selectedAgentId: id, agentInspectorOpen: !!id }),
  selectCollection: (id) => set({ selectedCollectionId: id }),
  selectWorkflow: (id) => set({ selectedWorkflowId: id }),
  selectRun: (id) => set({ selectedRunId: id }),
  selectPrompt: (id) => set({ selectedPromptId: id }),
  selectNode: (id) => set({ selectedNodeId: id }),

  setAgentStatus: (id, status) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === id ? { ...a, status } : a)),
    })),

  duplicateAgent: (id) => {
    const src = get().agents.find((a) => a.id === id);
    if (!src) return null;
    const copy: Agent = {
      ...src,
      id: `${src.id}_copy_${Date.now().toString(36)}`,
      name: `${src.name} Copy`,
      status: "idle",
      currentTask: null,
      queueDepth: 0,
      recentRuns: [],
    };
    set((s) => ({ agents: [copy, ...s.agents] }));
    return copy;
  },

  updateAgent: (id, updates) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })),

  addAgent: (agent) => set((s) => ({ agents: [agent, ...s.agents] })),

  markAllNotificationsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),
  dismissNotification: (id) =>
    set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),
  dismissAlert: (id) =>
    set((s) => ({ alerts: s.alerts.filter((a) => a.id !== id) })),

  pushToast: (t) =>
    set((s) => {
      const id = t.id ?? `t_${++toastSeq}`;
      const toast: ToastMessage = { ...t, id, variant: t.variant ?? "default" };
      setTimeout(() => get().removeToast(id), 4500);
      return { toasts: [...s.toasts, toast] };
    }),
  removeToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  openModal: (kind, payload) => set({ modal: { kind, payload } }),
  closeModal: () => set({ modal: null }),

  openDrawer: (id, payload) => set({ drawer: { id, payload } }),
  closeDrawer: () => set({ drawer: null }),

  confirm: (opts) =>
    new Promise<boolean>((resolve) => {
      set({ confirmDialog: { ...opts, resolve } });
    }),
  resolveConfirm: (value) => {
    const dlg = get().confirmDialog;
    if (dlg) dlg.resolve(value);
    set({ confirmDialog: null });
  },

  setAgentInspectorOpen: (v) => set({ agentInspectorOpen: v }),
  setWorkflowInspectorOpen: (v) => set({ workflowInspectorOpen: v }),
}));
