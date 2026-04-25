import { useState } from "react";
import {
  Activity,
  CalendarDays,
  ChartLine,
  CheckCircle2,
  Clock,
  Code2,
  Globe,
  PenTool,
  PlayCircle,
  Plus,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  User2,
  Workflow as WfIcon,
  Zap,
} from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { MetricCard } from "../components/ui/MetricCard";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useApp } from "../store/app";
import { workflowTemplates, recentWorkflowRuns } from "../mock/workflows";
import { PageHeader } from "./PageHeader";
import { cn } from "../lib/cn";
import type { Workflow, WorkflowNode } from "../types";
import { fmtDateTime } from "../lib/format";
import { DataTable, type Column } from "../components/ui/DataTable";

const stepIcons: Record<WorkflowNode["kind"], React.ComponentType<{ className?: string }>> = {
  trigger: Zap,
  research: Search,
  analyze: ChartLine,
  draft: PenTool,
  review: ShieldCheck,
  publish: Globe,
  tool: Code2,
  branch: WfIcon,
};

const stepColors: Record<WorkflowNode["kind"], string> = {
  trigger: "from-emerald-400/30 to-cyan-400/20 border-emerald-300/30",
  research: "from-cyan-400/30 to-sky-400/20 border-cyan-300/30",
  analyze: "from-sky-400/30 to-violet-400/20 border-sky-300/30",
  draft: "from-violet-400/30 to-fuchsia-400/20 border-violet-300/30",
  review: "from-fuchsia-400/30 to-rose-400/20 border-fuchsia-300/30",
  publish: "from-emerald-400/30 to-teal-400/20 border-emerald-300/30",
  tool: "from-amber-400/30 to-rose-400/20 border-amber-300/30",
  branch: "from-white/10 to-white/5 border-white/20",
};

export function WorkflowsPage() {
  const workflows = useApp((s) => s.workflows);
  const selectedId = useApp((s) => s.selectedWorkflowId);
  const selectedNodeId = useApp((s) => s.selectedNodeId);
  const selectNode = useApp((s) => s.selectNode);
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);
  const inspectorOpen = useApp((s) => s.workflowInspectorOpen);
  const setInspectorOpen = useApp((s) => s.setWorkflowInspectorOpen);

  const wf = workflows.find((w) => w.id === selectedId) ?? workflows[0];
  const [tplSearch, setTplSearch] = useState("");
  const [zoom, setZoom] = useState(100);
  const [running, setRunning] = useState(false);

  const filteredTpls = workflowTemplates.filter((t) =>
    t.name.toLowerCase().includes(tplSearch.toLowerCase()),
  );

  const onRun = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      pushToast({
        title: "Workflow run started",
        description: wf.name,
        variant: "success",
      });
    }, 1100);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Workflows"
        subtitle="Design, automate, and orchestrate repeatable processes with approvals, data, and scheduling."
        actions={
          <>
            <Button variant="secondary" icon={<Plus />} onClick={() => openModal("new-workflow")}>
              New Workflow
            </Button>
            <Button
              variant="secondary"
              icon={<Save />}
              onClick={() => pushToast({ title: "Draft saved", variant: "success" })}
            >
              Save Draft
            </Button>
            <Button variant="secondary" icon={<PlayCircle />} loading={running} onClick={onRun}>
              Run Now
            </Button>
            <Button variant="primary" icon={<ShieldCheck />} onClick={() => openModal("request-approval")}>
              Request Approval
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Active Workflows"
          value="24"
          delta="+2"
          deltaTone="up"
          icon={<WfIcon />}
          iconBg="bg-emerald-500/15 text-emerald-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Scheduled Today"
          value="18"
          delta="+4"
          deltaTone="neutral"
          icon={<CalendarDays />}
          iconBg="bg-sky-500/15 text-sky-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Success Rate"
          value="98.6%"
          delta="+1.2%"
          deltaTone="up"
          icon={<CheckCircle2 />}
          iconBg="bg-cyan-500/15 text-cyan-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Avg Runtime"
          value="6m 24s"
          delta="-12s"
          deltaTone="up"
          icon={<Clock />}
          iconBg="bg-violet-500/15 text-violet-300"
        />
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Templates */}
        <GlassCard className="col-span-12 lg:col-span-3" padded={false}>
          <div className="p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white mb-2">
              Workflow Templates
            </div>
            <Input
              icon={<Search />}
              size="sm"
              placeholder="Search templates…"
              value={tplSearch}
              onChange={(e) => setTplSearch(e.target.value)}
            />
          </div>
          <div className="p-2 space-y-1">
            {filteredTpls.map((t) => (
              <button
                key={t.id}
                onClick={() =>
                  pushToast({
                    title: `Loaded "${t.name}" template`,
                    description: "Saved as a new draft.",
                    variant: "success",
                  })
                }
                className="flex w-full items-start gap-3 rounded-xl px-2.5 py-2 text-left hover:bg-white/[0.05]"
              >
                <div className="grid size-9 place-items-center rounded-lg bg-white/[0.05] border border-white/[0.08]">
                  <Sparkles className="size-4 text-white/85" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-medium text-white truncate">{t.name}</span>
                    {(t as { badge?: string }).badge && (
                      <span className="rounded-md bg-violet-500/20 text-violet-200 px-1.5 py-0.5 text-[9.5px] tracking-tight">
                        {(t as { badge?: string }).badge}
                      </span>
                    )}
                  </div>
                  <div className="text-[11.5px] text-soft truncate">{t.description}</div>
                </div>
              </button>
            ))}
          </div>
          <div className="border-t border-white/[0.06] p-3">
            <button className="text-[12px] text-white/80 hover:text-white">
              Browse all templates →
            </button>
          </div>
        </GlassCard>

        {/* Canvas */}
        <GlassCard
          className={cn("col-span-12", inspectorOpen ? "lg:col-span-6" : "lg:col-span-9")}
          padded={false}
        >
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold tracking-tight text-white">{wf.name}</span>
              <StatusBadge
                status={wf.status === "Active" ? "active" : wf.status === "Paused" ? "paused" : "draft"}
                label={wf.status}
              />
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setZoom((z) => Math.max(60, z - 10))}
                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"
              >
                −
              </button>
              <span className="px-2 text-[12px] text-soft tabular-nums">{zoom}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(160, z + 10))}
                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"
              >
                +
              </button>
              <button
                onClick={() => setInspectorOpen(!inspectorOpen)}
                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] text-white/70"
                title="Toggle inspector"
              >
                ☰
              </button>
            </div>
          </div>

          <div
            className="relative p-6 min-h-[260px] overflow-x-auto scroll-y"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            <div
              style={{ transform: `scale(${zoom / 100})`, transformOrigin: "left top", display: "inline-block" }}
              className="flex items-center gap-3 py-4"
            >
              {wf.nodes.map((n, i) => {
                const Icon = stepIcons[n.kind] ?? WfIcon;
                const active = n.id === selectedNodeId;
                return (
                  <div key={n.id} className="flex items-center gap-3">
                    <button
                      onClick={() => selectNode(active ? null : n.id)}
                      className={cn(
                        "group relative w-[148px] rounded-2xl border p-3 transition-all bg-gradient-to-b text-left",
                        stepColors[n.kind],
                        active
                          ? "ring-2 ring-accent-blue/40 shadow-glow"
                          : "hover:bg-white/[0.06]",
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span className="grid size-6 place-items-center rounded-md bg-white/10">
                          <Icon className="size-3.5 text-white" />
                        </span>
                        <span className="text-[12px] font-semibold text-white">{n.title}</span>
                      </div>
                      <div className="mt-1.5 text-[11px] text-soft leading-tight">{n.subtitle}</div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openModal("add-step");
                        }}
                        className="absolute -right-2 -bottom-2 grid size-5 place-items-center rounded-full bg-white/10 border border-white/15 text-[12px] text-white/80 opacity-0 group-hover:opacity-100"
                        aria-label="Add step"
                      >
                        +
                      </button>
                    </button>
                    {i < wf.nodes.length - 1 && (
                      <div className="h-px w-7 bg-gradient-to-r from-white/10 via-white/30 to-white/10 relative">
                        <span className="absolute -right-1 -top-1 size-2 rounded-full bg-white/40" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-3">
            <div className="flex items-center gap-1.5 text-[11px] text-mute">
              <span className="grid size-5 place-items-center rounded-md bg-emerald-500/15 text-emerald-300 text-[9px]">●</span>
              <span className="grid size-5 place-items-center rounded-md bg-sky-500/15 text-sky-300 text-[9px]">●</span>
              <span className="grid size-5 place-items-center rounded-md bg-violet-500/15 text-violet-300 text-[9px]">●</span>
              <span className="grid size-5 place-items-center rounded-md bg-fuchsia-500/15 text-fuchsia-300 text-[9px]">●</span>
              <span className="grid size-5 place-items-center rounded-md bg-emerald-500/15 text-emerald-300 text-[9px]">●</span>
              <span className="ml-2 text-soft">Step legend</span>
            </div>
            <Button size="sm" variant="secondary" icon={<Plus />} onClick={() => openModal("add-step")}>
              Add Step
            </Button>
          </div>
        </GlassCard>

        {/* Inspector */}
        {inspectorOpen && (
          <GlassCard className="col-span-12 lg:col-span-3" padded={false}>
            <Inspector wf={wf} />
          </GlassCard>
        )}

        {/* Recent runs table */}
        <GlassCard className="col-span-12" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">Recent Workflow Runs</div>
            <button className="text-[12px] text-white/80 hover:text-white">View all runs →</button>
          </div>
          <DataTable
            rows={recentWorkflowRuns}
            rowKey={(r) => r.id}
            columns={
              [
                {
                  key: "wf",
                  header: "Workflow",
                  sortable: true,
                  sortValue: (r) => r.workflowName,
                  render: (r) => (
                    <div className="flex items-center gap-2.5">
                      <div className="grid size-7 place-items-center rounded-md border border-white/10 bg-white/[0.05]">
                        <WfIcon className="size-3.5 text-white/85" />
                      </div>
                      <span>{r.workflowName}</span>
                    </div>
                  ),
                },
                { key: "trigger", header: "Trigger", sortable: true, sortValue: (r) => r.trigger, render: (r) => r.trigger },
                {
                  key: "status",
                  header: "Status",
                  sortable: true,
                  sortValue: (r) => r.status,
                  render: (r) => (
                    <StatusBadge
                      status={
                        r.status === "Success"
                          ? "success"
                          : r.status === "Failed"
                            ? "failed"
                            : r.status === "Partial"
                              ? "partial"
                              : "running"
                      }
                      label={r.status}
                    />
                  ),
                },
                { key: "started", header: "Started", sortable: true, sortValue: (r) => r.startedISO, render: (r) => fmtDateTime(r.startedISO) },
                { key: "duration", header: "Duration", render: (r) => r.duration },
                {
                  key: "by",
                  header: "Run by",
                  render: (r) => (
                    <span className="inline-flex items-center gap-2">
                      <span className="grid size-5 place-items-center rounded-full bg-white/[0.05] border border-white/10">
                        <User2 className="size-3 text-white/80" />
                      </span>
                      {r.runBy}
                    </span>
                  ),
                },
              ] as Column<typeof recentWorkflowRuns[number]>[]
            }
          />
        </GlassCard>
      </div>
    </div>
  );
}

function Inspector({ wf }: { wf: Workflow }) {
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);

  return (
    <div className="p-4">
      <div className="text-[14px] font-semibold tracking-tight text-white">Workflow Inspector</div>

      <Section
        icon={<CalendarDays />}
        title="Schedule"
        right={
          <button
            onClick={() => pushToast({ title: "Schedule editor opened" })}
            className="text-[11.5px] text-white/70 hover:text-white"
          >
            Change
          </button>
        }
      >
        <div className="text-[12.5px] text-white">{wf.schedule}</div>
        <div className="text-[11px] text-mute">Timezone: {wf.timezone}</div>
      </Section>

      <Section
        icon={<Code2 />}
        title={`Variables (${wf.variables.length})`}
        right={
          <button
            onClick={() => pushToast({ title: "Variable editor opened" })}
            className="text-[11.5px] text-white/70 hover:text-white"
          >
            Manage
          </button>
        }
      >
        <div className="space-y-1">
          {wf.variables.slice(0, 3).map((v) => (
            <div key={v.key} className="flex items-center justify-between text-[12px]">
              <span className="text-white/85 font-mono">{v.key}</span>
              <span className="text-mute">{v.type}</span>
            </div>
          ))}
          {wf.variables.length > 3 && (
            <div className="text-[11.5px] text-mute">+{wf.variables.length - 3} more</div>
          )}
        </div>
      </Section>

      <Section
        icon={<RefreshCw />}
        title="Retry Policy"
        right={
          <button
            onClick={() => pushToast({ title: "Retry settings opened" })}
            className="text-[11.5px] text-white/70 hover:text-white"
          >
            Configure
          </button>
        }
      >
        <div className="text-[12px] text-soft">
          {wf.retryPolicy.retries} retries, {wf.retryPolicy.strategy}
        </div>
        <div className="text-[11px] text-mute">
          Initial delay: {wf.retryPolicy.initialDelay} · Max delay: {wf.retryPolicy.maxDelay}
        </div>
      </Section>

      <Section
        icon={<User2 />}
        title="Owner"
        right={
          <button
            onClick={() => pushToast({ title: "Ownership editor" })}
            className="text-[11.5px] text-white/70 hover:text-white"
          >
            Change
          </button>
        }
      >
        <div className="flex items-center gap-2">
          <div className="grid size-7 place-items-center rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-white">
            ET
          </div>
          <div>
            <div className="text-[12.5px] text-white">{wf.owner}</div>
            <div className="text-[11px] text-mute">Admin</div>
          </div>
        </div>
      </Section>

      <Section
        icon={<ShieldCheck />}
        title={`Approval Gates (${wf.approvalGates.length})`}
        right={
          <button
            onClick={() => openModal("request-approval")}
            className="text-[11.5px] text-white/70 hover:text-white"
          >
            Configure
          </button>
        }
      >
        {wf.approvalGates.length === 0 && (
          <div className="text-[12px] text-mute">No approval gates configured.</div>
        )}
        {wf.approvalGates.map((g) => (
          <div key={g.name} className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] text-white">{g.name}</span>
              {g.required && (
                <span className="rounded-md bg-emerald-500/15 text-emerald-300 px-1.5 py-0.5 text-[10px]">
                  Required
                </span>
              )}
            </div>
            <div className="text-[11px] text-mute">Approvers: {g.approvers}</div>
          </div>
        ))}
      </Section>

      <div className="mt-4 flex items-center gap-2 text-[11.5px] text-mute">
        <Activity className="size-3.5" /> Last edited 2 hours ago
      </div>
    </div>
  );
}

function Section({
  icon,
  title,
  right,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
      <div className="mb-1.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11.5px] text-soft uppercase tracking-wider">
          <span className="[&>svg]:size-3.5">{icon}</span>
          {title}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}
