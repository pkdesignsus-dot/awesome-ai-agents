import {
  Activity,
  Bell,
  CheckCircle2,
  Clock,
  CircleDollarSign,
  Coins,
  Download,
  Filter,
  PlayCircle,
  Plus,
  ShieldCheck,
  Timer,
  X,
  AlertTriangle,
  CheckSquare,
} from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { MetricCard } from "../components/ui/MetricCard";
import { StatusBadge } from "../components/ui/StatusBadge";
import { useApp } from "../store/app";
import { liveActivity } from "../mock/notifications";
import { upcomingAutomations } from "../mock/workflows";
import { overviewSparks } from "../mock/analytics";
import { downloadFile } from "../lib/format";
import { PageHeader } from "./PageHeader";
import { AgentAvatar, AgentIcon } from "../components/ui/AgentIcon";
import { Dropdown, DropdownItem } from "../components/ui/Dropdown";
import { useState } from "react";
import { cn } from "../lib/cn";

const filterOptions = ["All", "Workflow", "Tool Call", "Output", "Error"] as const;

export function OverviewPage() {
  const openModal = useApp((s) => s.openModal);
  const setPage = useApp((s) => s.setPage);
  const agents = useApp((s) => s.agents);
  const runs = useApp((s) => s.runs);
  const pushToast = useApp((s) => s.pushToast);
  const dismissAlert = useApp((s) => s.dismissAlert);
  const alerts = useApp((s) => s.alerts);
  const selectAgent = useApp((s) => s.selectAgent);
  const [filter, setFilter] = useState<(typeof filterOptions)[number]>("All");

  const filteredActivity =
    filter === "All"
      ? liveActivity
      : liveActivity.filter((a) => a.tag === filter);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Overview"
        subtitle="Real-time summary of your Claude operations."
      />

      <div className="grid grid-cols-12 gap-4">
        {/* System Status */}
        <GlassCard className="col-span-12 lg:col-span-4">
          <div className="text-[13px] font-semibold tracking-tight text-white mb-3">
            System Status
          </div>
          <div className="flex items-center gap-4">
            <HealthRing value={98.6} />
            <div className="flex-1 grid grid-cols-2 gap-y-3 gap-x-2 text-[12.5px]">
              <Stat label="Active Agents" value={`${agents.filter((a) => a.status !== "idle").length}`} delta="+2" />
              <Stat label="Queued Tasks" value="18" delta="-5" />
              <Stat label="Approvals Needed" value="7" delta="-2" />
              <Stat label="Uptime" value="99.97%" caption="30d" />
            </div>
          </div>
        </GlassCard>

        {/* KPIs */}
        <MetricCard
          className="col-span-6 lg:col-span-2"
          label="Success Rate"
          value="98.6%"
          delta="+1.2%"
          deltaTone="up"
          icon={<Activity />}
          iconBg="bg-emerald-500/15 text-emerald-300"
          spark={overviewSparks.successRate}
          sparkColor="#34d399"
        />
        <MetricCard
          className="col-span-6 lg:col-span-2"
          label="Avg. Latency"
          value="1.42s"
          delta="-0.18s"
          deltaTone="up"
          icon={<Timer />}
          iconBg="bg-sky-500/15 text-sky-300"
          spark={overviewSparks.latency}
          sparkColor="#5b8cff"
        />
        <MetricCard
          className="col-span-6 lg:col-span-2"
          label="Token Usage (Today)"
          value="12.8M"
          delta="+8.4%"
          deltaTone="neutral"
          icon={<Coins />}
          iconBg="bg-violet-500/15 text-violet-300"
          spark={overviewSparks.tokens}
          sparkColor="#a78bfa"
        />
        <MetricCard
          className="col-span-6 lg:col-span-2"
          label="Spend (Today)"
          value="$342.71"
          delta="-6.3%"
          deltaTone="up"
          icon={<CircleDollarSign />}
          iconBg="bg-cyan-500/15 text-cyan-300"
          spark={overviewSparks.spend}
          sparkColor="#22d3ee"
        />

        {/* Live Activity */}
        <GlassCard className="col-span-12 lg:col-span-5" padded={false}>
          <div className="flex items-center justify-between p-5 pb-2">
            <div className="text-[13px] font-semibold tracking-tight text-white">
              Live Activity
            </div>
            <div className="flex items-center gap-2">
              <Dropdown
                width={150}
                trigger={
                  <button className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 text-[11.5px] text-white/80 hover:bg-white/[0.06]">
                    <Filter className="size-3" /> {filter}
                  </button>
                }
              >
                {(close) => (
                  <>
                    {filterOptions.map((f) => (
                      <DropdownItem
                        key={f}
                        active={filter === f}
                        onClick={() => {
                          setFilter(f);
                          close();
                        }}
                      >
                        {f}
                      </DropdownItem>
                    ))}
                  </>
                )}
              </Dropdown>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10.5px] text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400 live-dot" />
                Live
              </span>
            </div>
          </div>
          <div className="px-2 pb-2">
            {filteredActivity.length === 0 && (
              <div className="px-5 py-6 text-center text-[12.5px] text-soft">
                No matching activity in the last 30 minutes.
              </div>
            )}
            {filteredActivity.map((a) => (
              <div
                key={a.id}
                className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-white/[0.04] transition-colors"
              >
                <div className="grid size-9 place-items-center rounded-lg bg-white/[0.05] border border-white/8">
                  <AgentIcon iconKey={a.iconKey} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-medium text-white">
                    {a.actor}
                  </div>
                  <div className="text-[12px] text-soft truncate">{a.text}</div>
                </div>
                <div className="text-right">
                  <div className="text-[11.5px] text-mute">{a.ago}</div>
                  <div className="text-[10.5px] text-soft">{a.tag}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-white/8 px-5 py-2.5">
            <button
              onClick={() => setPage("runs")}
              className="text-[12px] text-white/80 hover:text-white inline-flex items-center gap-1"
            >
              View all activity <span aria-hidden>›</span>
            </button>
          </div>
        </GlassCard>

        {/* Upcoming Automations */}
        <GlassCard className="col-span-12 lg:col-span-3">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold tracking-tight text-white">
              Upcoming Automations
            </div>
            <Clock className="size-3.5 text-white/50" />
          </div>
          <div className="text-center text-[12px] text-soft mb-3">
            <span className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08]">
              May 20 — 26
            </span>
          </div>
          <div className="space-y-2">
            {upcomingAutomations.map((u) => (
              <div
                key={u.id}
                className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2"
              >
                <div className="text-[12.5px] font-medium text-white">
                  {u.name}
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[11.5px] text-soft">{u.when}</span>
                  <StatusBadge status="scheduled" label="Scheduled" />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setPage("workflows")}
            className="mt-3 text-[12px] text-white/80 hover:text-white inline-flex items-center gap-1"
          >
            View calendar <span aria-hidden>›</span>
          </button>
        </GlassCard>

        {/* Agent Roster */}
        <GlassCard className="col-span-12 lg:col-span-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold tracking-tight text-white">
              Agent Roster
            </div>
            <button
              onClick={() => setPage("agents")}
              className="text-[12px] text-white/70 hover:text-white"
            >
              View all
            </button>
          </div>
          <div className="space-y-1.5">
            {agents.slice(0, 6).map((a) => {
              const statusKey =
                a.status === "online"
                  ? "online"
                  : a.status === "running"
                    ? "running"
                    : a.status === "idle"
                      ? "idle"
                      : a.status === "busy"
                        ? "busy"
                        : "paused";
              return (
                <button
                  key={a.id}
                  onClick={() => {
                    selectAgent(a.id);
                    setPage("agents");
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-white/[0.05] transition-colors text-left"
                >
                  <AgentAvatar iconKey={a.iconKey} gradient={a.avatarColor} size={32} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-white truncate">
                      {a.name}
                    </div>
                    <div className="text-[11.5px] text-mute truncate">
                      {a.model}
                    </div>
                  </div>
                  <StatusBadge status={statusKey} pulsing={a.status === "running" || a.status === "online"} />
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Alerts */}
        <GlassCard className="col-span-12 lg:col-span-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold tracking-tight text-white">
              Alerts
            </div>
            <Bell className="size-3.5 text-white/50" />
          </div>
          <div className="space-y-2">
            {alerts.length === 0 && (
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 text-center text-[12.5px] text-soft">
                No alerts. All clear.
              </div>
            )}
            {alerts.map((a) => {
              const Icon =
                a.severity === "ok"
                  ? CheckCircle2
                  : a.severity === "warn"
                    ? AlertTriangle
                    : AlertTriangle;
              const color =
                a.severity === "ok"
                  ? "text-emerald-300 bg-emerald-500/15"
                  : a.severity === "warn"
                    ? "text-amber-300 bg-amber-500/15"
                    : "text-rose-300 bg-rose-500/15";
              return (
                <div
                  key={a.id}
                  className="flex items-start gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3"
                >
                  <span className={cn("grid size-8 place-items-center rounded-lg", color)}>
                    <Icon className="size-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] font-medium text-white truncate">
                      {a.title}
                    </div>
                    <div className="text-[11.5px] text-soft">{a.detail}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge
                      status={
                        a.severity === "ok"
                          ? "success"
                          : a.severity === "warn"
                            ? "warning"
                            : "critical"
                      }
                      label={a.state}
                    />
                    <span className="text-[11px] text-mute">{a.ago}</span>
                    <button
                      onClick={() => dismissAlert(a.id)}
                      className="rounded-md p-1 text-white/50 hover:bg-white/[0.06]"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <button
            className="mt-3 text-[12px] text-white/80 hover:text-white inline-flex items-center gap-1"
            onClick={() => pushToast({ title: "All alerts loaded" })}
          >
            View all alerts <span aria-hidden>›</span>
          </button>
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard className="col-span-12 lg:col-span-4" padded>
          <div className="text-[13px] font-semibold tracking-tight text-white mb-3">
            Quick Actions
          </div>
          <div className="grid grid-cols-2 gap-2">
            <QuickAction
              icon={<PlayCircle />}
              label="Run Workflow"
              caption="Execute a workflow"
              gradient="from-accent-blue/30 to-accent-purple/20"
              onClick={() => openModal("run-workflow")}
            />
            <QuickAction
              icon={<ShieldCheck />}
              label="Review Approval"
              caption="7 pending approvals"
              gradient="from-emerald-400/25 to-cyan-400/20"
              onClick={() => openModal("review-approval")}
            />
            <QuickAction
              icon={<Plus />}
              label="New Agent"
              caption="Create an agent"
              gradient="from-fuchsia-400/25 to-violet-400/20"
              onClick={() => openModal("new-agent")}
            />
            <QuickAction
              icon={<Download />}
              label="Export Logs"
              caption="Download system logs"
              gradient="from-amber-400/20 to-rose-400/20"
              onClick={() => {
                downloadFile(
                  "mission-control-logs.json",
                  JSON.stringify(runs, null, 2),
                );
                pushToast({
                  title: "Logs exported",
                  description: `${runs.length} runs downloaded`,
                  variant: "success",
                });
              }}
            />
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function HealthRing({ value }: { value: number }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  const off = c - (Math.min(100, value) / 100) * c;
  return (
    <div className="relative grid size-[110px] place-items-center">
      <svg width="110" height="110" viewBox="0 0 110 110">
        <defs>
          <linearGradient id="health-grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle cx="55" cy="55" r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
        <circle
          cx="55"
          cy="55"
          r={r}
          stroke="url(#health-grad)"
          strokeWidth="8"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
          transform="rotate(-90 55 55)"
          style={{ filter: "drop-shadow(0 0 8px rgba(52,211,153,0.5))" }}
        />
      </svg>
      <div className="absolute grid size-12 place-items-center rounded-full bg-emerald-500/20 border border-emerald-400/30">
        <CheckSquare className="size-5 text-emerald-300" />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  delta,
  caption,
}: {
  label: string;
  value: string;
  delta?: string;
  caption?: string;
}) {
  const positive = delta?.startsWith("+");
  return (
    <div>
      <div className="text-[11px] text-mute tracking-tight">{label}</div>
      <div className="text-[16px] font-semibold tracking-tight text-white tabular-nums">
        {value}
        {delta && (
          <span
            className={cn(
              "ml-1.5 text-[11px] font-medium",
              positive ? "text-emerald-300" : "text-rose-300",
            )}
          >
            {delta}
          </span>
        )}
      </div>
      <div className="text-[10.5px] text-mute">{caption ?? "vs 1h ago"}</div>
    </div>
  );
}

function QuickAction({
  icon,
  label,
  caption,
  gradient,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  caption: string;
  gradient: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left hover:bg-white/[0.06] transition-all active:scale-[0.99]"
    >
      <div
        className={cn(
          "grid size-9 place-items-center rounded-lg border border-white/10 bg-gradient-to-br",
          gradient,
        )}
      >
        <span className="text-white [&>svg]:size-4">{icon}</span>
      </div>
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-white">{label}</div>
        <div className="text-[11.5px] text-soft truncate">{caption}</div>
      </div>
    </button>
  );
}
