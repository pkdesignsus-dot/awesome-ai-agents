import { useMemo, useState } from "react";
import {
  Activity,
  Bot,
  CheckCircle2,
  CircleDollarSign,
  Copy,
  Edit3,
  Filter,
  Grid2x2,
  ListIcon,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Search,
  Workflow,
  X,
} from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { MetricCard } from "../components/ui/MetricCard";
import { StatusBadge, StatusDot } from "../components/ui/StatusBadge";
import { Button } from "../components/ui/Button";
import { Input, Select } from "../components/ui/Input";
import { Dropdown, DropdownItem, DropdownSeparator } from "../components/ui/Dropdown";
import { useApp } from "../store/app";
import { PageHeader } from "./PageHeader";
import { AgentAvatar, AgentIcon } from "../components/ui/AgentIcon";
import { cn } from "../lib/cn";
import type { Agent, AgentStatus } from "../types";

export function AgentsPage() {
  const agents = useApp((s) => s.agents);
  const selectedId = useApp((s) => s.selectedAgentId);
  const selectAgent = useApp((s) => s.selectAgent);
  const setStatus = useApp((s) => s.setAgentStatus);
  const duplicate = useApp((s) => s.duplicateAgent);
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);
  const inspectorOpen = useApp((s) => s.agentInspectorOpen);
  const setInspectorOpen = useApp((s) => s.setAgentInspectorOpen);

  const [search, setSearch] = useState("");
  const [statusF, setStatusF] = useState<"all" | AgentStatus>("all");
  const [capF, setCapF] = useState("all");
  const [ownerF, setOwnerF] = useState("all");
  const [sort, setSort] = useState<"last" | "name" | "queue">("last");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let arr = [...agents];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      arr = arr.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.capability.toLowerCase().includes(q),
      );
    }
    if (statusF !== "all") arr = arr.filter((a) => a.status === statusF);
    if (capF !== "all") arr = arr.filter((a) => a.capability === capF);
    if (ownerF !== "all") arr = arr.filter((a) => a.owner === ownerF);
    arr.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "queue") return b.queueDepth - a.queueDepth;
      return new Date(b.lastActiveISO).getTime() - new Date(a.lastActiveISO).getTime();
    });
    return arr;
  }, [agents, search, statusF, capF, ownerF, sort]);

  const selected = agents.find((a) => a.id === selectedId) ?? null;

  const totals = {
    total: agents.length,
    active: agents.filter((a) => a.status !== "idle" && a.status !== "paused").length,
    avgCompletion: 0.913,
    avgCost: 0.083,
  };

  const owners = Array.from(new Set(agents.map((a) => a.owner)));
  const caps = Array.from(new Set(agents.map((a) => a.capability)));

  return (
    <div className="space-y-4">
      <PageHeader
        title="Agents"
        subtitle="Manage all Claude agent workers, their capabilities, and performance."
      />

      <div className="grid grid-cols-12 gap-4">
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Total Agents"
          value={totals.total}
          delta={`+${4} vs yesterday`}
          deltaTone="up"
          icon={<Bot />}
          iconBg="bg-violet-500/15 text-violet-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Active Now"
          value={totals.active}
          caption="of total"
          delta={`${Math.round((totals.active / totals.total) * 100)}%`}
          deltaTone="neutral"
          icon={<Activity />}
          iconBg="bg-emerald-500/15 text-emerald-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Avg Completion Rate"
          value="91.3%"
          delta="+2.8%"
          deltaTone="up"
          icon={<CheckCircle2 />}
          iconBg="bg-cyan-500/15 text-cyan-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Avg Cost per Run"
          value="$0.083"
          delta="-12.4%"
          deltaTone="up"
          icon={<CircleDollarSign />}
          iconBg="bg-rose-500/15 text-rose-300"
        />
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className={cn("col-span-12", inspectorOpen && selected ? "lg:col-span-9" : "lg:col-span-12")}>
          <GlassCard padded={false}>
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2 p-4 border-b border-white/[0.06]">
              <Input
                icon={<Search />}
                placeholder="Search agents…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                size="sm"
                className="min-w-[260px] flex-1"
              />
              <Select
                value={statusF}
                onChange={(v) => setStatusF(v as typeof statusF)}
                size="sm"
                label="Status:"
                options={[
                  { value: "all", label: "All" },
                  { value: "online", label: "Online" },
                  { value: "running", label: "Running" },
                  { value: "idle", label: "Idle" },
                  { value: "busy", label: "Busy" },
                  { value: "paused", label: "Paused" },
                ]}
              />
              <Select
                value={capF}
                onChange={setCapF}
                size="sm"
                label="Capability:"
                options={[{ value: "all", label: "All" }, ...caps.map((c) => ({ value: c, label: c }))]}
              />
              <Select
                value={ownerF}
                onChange={setOwnerF}
                size="sm"
                label="Owner:"
                options={[{ value: "all", label: "All" }, ...owners.map((o) => ({ value: o, label: o }))]}
              />
              <button
                onClick={() => {
                  setSearch("");
                  setStatusF("all");
                  setCapF("all");
                  setOwnerF("all");
                }}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] text-white/65 hover:bg-white/[0.05]"
              >
                <Filter className="size-3" /> More filters
              </button>
              <div className="ml-auto flex items-center gap-2">
                <Select
                  value={sort}
                  onChange={(v) => setSort(v as typeof sort)}
                  size="sm"
                  label="Sort:"
                  options={[
                    { value: "last", label: "Last active" },
                    { value: "name", label: "Name" },
                    { value: "queue", label: "Queue" },
                  ]}
                />
                <div className="flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-0.5">
                  <button
                    onClick={() => setView("grid")}
                    className={cn(
                      "grid size-7 place-items-center rounded-md",
                      view === "grid" ? "bg-white/[0.10] text-white" : "text-white/60",
                    )}
                  >
                    <Grid2x2 className="size-3.5" />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={cn(
                      "grid size-7 place-items-center rounded-md",
                      view === "list" ? "bg-white/[0.10] text-white" : "text-white/60",
                    )}
                  >
                    <ListIcon className="size-3.5" />
                  </button>
                </div>
                <Button variant="primary" size="sm" icon={<Plus />} onClick={() => openModal("new-agent")}>
                  New Agent
                </Button>
              </div>
            </div>

            {/* Cards */}
            <div className="p-4">
              {filtered.length === 0 ? (
                <div className="px-6 py-10 text-center">
                  <div className="text-[14px] font-semibold text-white">No agents match your filters.</div>
                  <div className="mt-1 text-[13px] text-soft">Try clearing filters or create a new agent.</div>
                </div>
              ) : view === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
                  {filtered.map((a) => (
                    <AgentCard
                      key={a.id}
                      agent={a}
                      selected={a.id === selectedId}
                      onSelect={() => selectAgent(a.id)}
                      onPause={() => {
                        setStatus(a.id, a.status === "paused" ? "idle" : "paused");
                        pushToast({
                          title: a.status === "paused" ? "Agent resumed" : "Agent paused",
                          description: a.name,
                        });
                      }}
                      onDuplicate={() => {
                        const copy = duplicate(a.id);
                        if (copy) {
                          pushToast({
                            title: "Agent duplicated",
                            description: copy.name,
                            variant: "success",
                          });
                        }
                      }}
                      onEdit={() => openModal("edit-agent", { agentId: a.id })}
                      onAssign={() => openModal("assign-workflow", { agentId: a.id })}
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => selectAgent(a.id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                        a.id === selectedId
                          ? "bg-white/[0.07] border border-white/[0.10]"
                          : "hover:bg-white/[0.05] border border-transparent",
                      )}
                    >
                      <AgentAvatar iconKey={a.iconKey} gradient={a.avatarColor} size={32} />
                      <div className="flex-1 grid grid-cols-5 gap-3 items-center min-w-0">
                        <div className="min-w-0">
                          <div className="text-[13px] font-medium text-white truncate">{a.name}</div>
                          <div className="text-[11.5px] text-mute truncate">{a.capability}</div>
                        </div>
                        <div className="text-[12px] text-soft truncate">{a.model}</div>
                        <div className="text-[12px] text-soft truncate">{a.toolsConnected} tools</div>
                        <div className="text-[12px] text-soft truncate">{a.queueDepth} queued</div>
                        <div className="flex justify-end">
                          <StatusBadge
                            status={a.status === "online" || a.status === "running" || a.status === "busy" || a.status === "idle" || a.status === "paused" ? a.status : "idle"}
                          />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.06] text-[12px] text-soft">
              <div>Showing {filtered.length} of {agents.length} agents</div>
              <div className="flex items-center gap-1">
                <button className="rounded-md px-2 py-0.5 hover:bg-white/[0.06]">‹</button>
                <button className="rounded-md bg-white/[0.10] px-2 py-0.5 text-white">1</button>
                <button className="rounded-md px-2 py-0.5 hover:bg-white/[0.06]">2</button>
                <button className="rounded-md px-2 py-0.5 hover:bg-white/[0.06]">3</button>
                <button className="rounded-md px-2 py-0.5 hover:bg-white/[0.06]">›</button>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Inspector */}
        {inspectorOpen && selected && (
          <GlassCard className="col-span-12 lg:col-span-3" padded={false}>
            <Inspector
              agent={selected}
              onClose={() => setInspectorOpen(false)}
              onPause={() => {
                setStatus(selected.id, selected.status === "paused" ? "idle" : "paused");
                pushToast({ title: selected.status === "paused" ? "Agent resumed" : "Agent paused", description: selected.name });
              }}
              onDuplicate={() => {
                const copy = duplicate(selected.id);
                if (copy) pushToast({ title: "Duplicated", description: copy.name, variant: "success" });
              }}
              onEdit={() => openModal("edit-agent", { agentId: selected.id })}
              onAssign={() => openModal("assign-workflow", { agentId: selected.id })}
            />
          </GlassCard>
        )}
      </div>
    </div>
  );
}

function AgentCard({
  agent,
  selected,
  onSelect,
  onPause,
  onDuplicate,
  onEdit,
  onAssign,
}: {
  agent: Agent;
  selected: boolean;
  onSelect: () => void;
  onPause: () => void;
  onDuplicate: () => void;
  onEdit: () => void;
  onAssign: () => void;
}) {
  const primaryLabel =
    agent.status === "running" || agent.status === "busy"
      ? "View Queue"
      : agent.status === "paused"
        ? "Resume"
        : agent.queueDepth > 0
          ? "Open"
          : "Run Now";

  return (
    <div
      onClick={onSelect}
      className={cn(
        "group relative rounded-2xl border p-3.5 cursor-pointer transition-all",
        selected
          ? "border-accent-blue/50 bg-white/[0.06] shadow-glow"
          : "border-white/8 bg-white/[0.03] hover:bg-white/[0.05]",
      )}
    >
      <div className="flex items-start gap-3">
        <AgentAvatar iconKey={agent.iconKey} gradient={agent.avatarColor} size={36} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-white truncate">{agent.name}</span>
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-soft">
            <StatusDot
              status={
                agent.status === "online" || agent.status === "running" || agent.status === "busy" || agent.status === "idle" || agent.status === "paused" ? agent.status : "idle"
              }
              pulsing={agent.status === "running" || agent.status === "online"}
            />
            <span className="capitalize">{agent.status}</span>
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-y-1.5 text-[11.5px]">
        <Row k="Model" v={agent.model} />
        <Row k="Tools" v={`${agent.toolsConnected} connected`} />
        <Row k="Current Task" v={agent.currentTask ?? "—"} />
        <Row k="Queue" v={`${agent.queueDepth} tasks`} />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Button
          size="sm"
          variant={selected ? "primary" : "secondary"}
          className="flex-1"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
        >
          {primaryLabel}
        </Button>
        <Dropdown
          align="end"
          trigger={
            <button
              onClick={(e) => e.stopPropagation()}
              className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"
            >
              <MoreHorizontal className="size-4 text-white/80" />
            </button>
          }
        >
          {(close) => (
            <>
              <DropdownItem
                icon={agent.status === "paused" ? <Play /> : <Pause />}
                onClick={() => {
                  onPause();
                  close();
                }}
              >
                {agent.status === "paused" ? "Resume" : "Pause"}
              </DropdownItem>
              <DropdownItem
                icon={<Copy />}
                onClick={() => {
                  onDuplicate();
                  close();
                }}
              >
                Duplicate
              </DropdownItem>
              <DropdownItem
                icon={<Edit3 />}
                onClick={() => {
                  onEdit();
                  close();
                }}
              >
                Edit
              </DropdownItem>
              <DropdownSeparator />
              <DropdownItem
                icon={<Workflow />}
                onClick={() => {
                  onAssign();
                  close();
                }}
              >
                Assign Workflow
              </DropdownItem>
            </>
          )}
        </Dropdown>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <>
      <div className="text-mute">{k}</div>
      <div className="text-white text-right truncate">{v}</div>
    </>
  );
}

function Inspector({
  agent,
  onClose,
  onPause,
  onDuplicate,
  onEdit,
  onAssign,
}: {
  agent: Agent;
  onClose: () => void;
  onPause: () => void;
  onDuplicate: () => void;
  onEdit: () => void;
  onAssign: () => void;
}) {
  return (
    <div className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <AgentAvatar iconKey={agent.iconKey} gradient={agent.avatarColor} size={36} />
          <div>
            <div className="text-[14px] font-semibold tracking-tight text-white">
              {agent.name}
            </div>
            <div className="mt-0.5 inline-flex items-center gap-1.5 text-[11.5px] text-soft">
              <StatusDot
                status={
                  agent.status === "online" || agent.status === "running" || agent.status === "busy" || agent.status === "idle" || agent.status === "paused" ? agent.status : "idle"
                }
                pulsing={agent.status === "running" || agent.status === "online"}
              />
              <span className="capitalize">{agent.status}</span>
            </div>
          </div>
        </div>
        <button onClick={onClose} className="rounded-lg p-1 text-white/60 hover:bg-white/[0.06]">
          <X className="size-4" />
        </button>
      </div>

      <div className="mt-4">
        <div className="text-[11.5px] uppercase tracking-wider text-mute mb-1">Description</div>
        <div className="text-[12.5px] text-soft">{agent.description}</div>
      </div>

      <Section title="Permissions">
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12.5px] font-medium text-white">{agent.permissions}</div>
              <div className="text-[11px] text-mute">
                Can access knowledge, web, and internal data sources.
              </div>
            </div>
            <Button size="sm" variant="soft" onClick={onEdit}>Manage</Button>
          </div>
        </div>
      </Section>

      <Section
        title={`Tools (${agent.toolsConnected})`}
        right={
          <button
            onClick={onEdit}
            className="text-[11.5px] text-white/70 hover:text-white"
          >
            Manage
          </button>
        }
      >
        <div className="flex flex-wrap gap-1.5">
          {agent.toolKeys.map((k) => (
            <div
              key={k}
              className="grid size-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03]"
            >
              <AgentIcon iconKey={k} size={14} />
            </div>
          ))}
          <div className="grid size-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[10.5px] text-soft">
            +{Math.max(0, agent.toolsConnected - agent.toolKeys.length)}
          </div>
        </div>
      </Section>

      <Section title="Memory">
        <div className="flex items-center justify-between text-[11.5px] text-soft mb-1">
          <span>{Math.round((agent.memoryUsedGB / agent.memoryTotalGB) * 100)}% used</span>
          <span>
            {agent.memoryUsedGB} GB / {agent.memoryTotalGB} GB
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-purple"
            style={{ width: `${(agent.memoryUsedGB / agent.memoryTotalGB) * 100}%` }}
          />
        </div>
      </Section>

      <Section
        title="Recent Runs"
        right={<span className="text-[11.5px] text-white/70">View all</span>}
      >
        <div className="space-y-1.5">
          {agent.recentRuns.length === 0 && (
            <div className="text-[12px] text-mute">No recent runs.</div>
          )}
          {agent.recentRuns.map((r) => (
            <div key={r.id} className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-3 py-2">
              <div className="flex items-center justify-between">
                <div className="text-[12.5px] font-medium text-white truncate">{r.name}</div>
                <span
                  className={cn(
                    "text-[11px]",
                    r.status === "Succeeded" && "text-emerald-300",
                    r.status === "Failed" && "text-rose-300",
                    r.status === "Running" && "text-cyan-300",
                  )}
                >
                  {r.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-mute">
                <span>{r.time}</span>
                <span>
                  {r.duration} · ${r.cost.toFixed(4)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Quick Actions">
        <div className="grid grid-cols-2 gap-2">
          <QA
            icon={<Pause />}
            label={agent.status === "paused" ? "Resume" : "Pause"}
            sub={agent.status === "paused" ? "Resume tasks" : "Temporarily stop new tasks"}
            onClick={onPause}
          />
          <QA icon={<Copy />} label="Duplicate" sub="Clone this agent" onClick={onDuplicate} />
          <QA icon={<Edit3 />} label="Edit" sub="Update settings" onClick={onEdit} />
          <QA icon={<Workflow />} label="Assign Workflow" sub="Connect a workflow" onClick={onAssign} />
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  right,
  children,
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4">
      <div className="mb-1.5 flex items-center justify-between">
        <div className="text-[11.5px] uppercase tracking-wider text-mute">{title}</div>
        {right}
      </div>
      {children}
    </div>
  );
}

function QA({
  icon,
  label,
  sub,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5 text-left hover:bg-white/[0.06]"
    >
      <span className="grid size-7 place-items-center rounded-lg bg-white/[0.06] text-white/85 [&>svg]:size-3.5">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[12px] font-medium text-white truncate">{label}</span>
        <span className="block text-[10.5px] text-mute truncate">{sub}</span>
      </span>
    </button>
  );
}
