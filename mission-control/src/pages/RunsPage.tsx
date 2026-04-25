import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Box,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Database,
  Download,
  Filter,
  Inbox,
  Loader2,
  MoreHorizontal,
  PlayCircle,
  Search,
  Wrench,
  XCircle,
} from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { MetricCard } from "../components/ui/MetricCard";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Input, Select, Toggle } from "../components/ui/Input";
import { useApp } from "../store/app";
import { PageHeader } from "./PageHeader";
import type { LogEntry, Run, RunTraceStep } from "../types";
import { cn } from "../lib/cn";
import { downloadFile, fmtCompact, fmtCurrency, fmtDateTime } from "../lib/format";
import { Button } from "../components/ui/Button";
import { Dropdown, DropdownItem } from "../components/ui/Dropdown";
import { AgentIcon } from "../components/ui/AgentIcon";
import { DataTable, type Column } from "../components/ui/DataTable";

const stepIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Input: Inbox,
  Planning: Box,
  "Tool Call": Wrench,
  Retrieval: Database,
  Output: Code2,
  Approval: CheckCircle2,
  Complete: CheckCircle2,
};

export function RunsPage() {
  const runs = useApp((s) => s.runs);
  const selectedId = useApp((s) => s.selectedRunId);
  const select = useApp((s) => s.selectRun);
  const pushToast = useApp((s) => s.pushToast);
  const openModal = useApp((s) => s.openModal);

  const [search, setSearch] = useState("");
  const [agentF, setAgentF] = useState("all");
  const [wfF, setWfF] = useState("all");
  const [statusF, setStatusF] = useState("all");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [logTab, setLogTab] = useState<"logs" | "errors" | "metadata">("logs");
  const [logSearch, setLogSearch] = useState("");
  const [logLevel, setLogLevel] = useState<"all" | "INFO" | "DEBUG" | "WARN" | "ERROR">("all");

  const filteredRuns = useMemo(() => {
    let arr = runs;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      arr = arr.filter(
        (r) =>
          r.id.toLowerCase().includes(q) ||
          r.agent.toLowerCase().includes(q) ||
          r.workflow.toLowerCase().includes(q),
      );
    }
    if (agentF !== "all") arr = arr.filter((r) => r.agent === agentF);
    if (wfF !== "all") arr = arr.filter((r) => r.workflow === wfF);
    if (statusF !== "all") arr = arr.filter((r) => r.status === statusF);
    return arr;
  }, [runs, search, agentF, wfF, statusF]);

  const selected = runs.find((r) => r.id === selectedId) ?? runs[0];

  const filteredLogs = selected.logs.filter((l) => {
    if (logLevel !== "all" && l.level !== logLevel) return false;
    if (logSearch.trim() && !l.message.toLowerCase().includes(logSearch.toLowerCase())) return false;
    return true;
  });

  const totals = {
    total: 1248,
    failed: 37,
    avgLatency: 1.42,
    toolCalls: 5628,
  };

  const agentOptions = [
    { value: "all", label: "All Agents" },
    ...Array.from(new Set(runs.map((r) => r.agent))).map((a) => ({ value: a, label: a })),
  ];
  const wfOptions = [
    { value: "all", label: "All Workflows" },
    ...Array.from(new Set(runs.map((r) => r.workflow))).map((w) => ({ value: w, label: w })),
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Runs & Traces"
        subtitle="Observability, logs, and debugging for all agent executions."
      />

      <div className="grid grid-cols-12 gap-4">
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Total Runs Today"
          value={fmtCompact(totals.total)}
          delta="+18.4%"
          deltaTone="up"
          icon={<PlayCircle />}
          iconBg="bg-sky-500/15 text-sky-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Failed Runs"
          value={totals.failed}
          delta="+6.2%"
          deltaTone="down"
          icon={<AlertTriangle />}
          iconBg="bg-rose-500/15 text-rose-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Avg Latency"
          value={`${totals.avgLatency}s`}
          delta="-0.18s"
          deltaTone="up"
          icon={<Clock />}
          iconBg="bg-cyan-500/15 text-cyan-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Tool Calls"
          value={fmtCompact(totals.toolCalls)}
          delta="+12.7%"
          deltaTone="neutral"
          icon={<Code2 />}
          iconBg="bg-violet-500/15 text-violet-300"
        />
      </div>

      {/* Filters */}
      <GlassCard padded={false}>
        <div className="flex flex-wrap items-center gap-2 p-3">
          <Input
            icon={<Search />}
            size="sm"
            placeholder="Search runs by ID, agent, workflow…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-w-[300px] flex-1"
          />
          <Select size="sm" value={agentF} onChange={setAgentF} options={agentOptions} />
          <Select size="sm" value={wfF} onChange={setWfF} options={wfOptions} />
          <Select
            size="sm"
            value={statusF}
            onChange={setStatusF}
            options={[
              { value: "all", label: "All Statuses" },
              { value: "Success", label: "Success" },
              { value: "Failed", label: "Failed" },
              { value: "Running", label: "Running" },
            ]}
          />
          <Button size="sm" variant="soft" icon={<Filter />} onClick={() => openModal("filters")}>
            Filters
          </Button>
          <div className="ml-auto flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-[12px] text-soft">
              Auto-refresh
              <Toggle checked={autoRefresh} onChange={setAutoRefresh} size="sm" />
            </span>
            <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px]", autoRefresh ? "bg-emerald-500/15 text-emerald-300" : "bg-white/[0.05] text-soft")}>
              <span className={cn("size-1.5 rounded-full", autoRefresh ? "bg-emerald-400 live-dot" : "bg-white/40")} />
              {autoRefresh ? "Live" : "Paused"}
            </span>
          </div>
        </div>
      </GlassCard>

      {/* Trace + logs */}
      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-8" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-2 min-w-0">
              {selected.status === "Success" && (
                <CheckCircle2 className="size-4 text-emerald-300" />
              )}
              {selected.status === "Failed" && (
                <XCircle className="size-4 text-rose-300" />
              )}
              {selected.status === "Running" && (
                <Loader2 className="size-4 text-cyan-300 animate-spin" />
              )}
              <span className="text-[14px] font-semibold tracking-tight text-white">
                Run <span className="font-mono text-[12.5px] text-soft">{selected.id}</span>
              </span>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(selected.id);
                  pushToast({ title: "Run ID copied", variant: "success" });
                }}
                className="rounded-md p-1 text-white/60 hover:bg-white/[0.06]"
              >
                <Copy className="size-3.5" />
              </button>
              <span className="rounded-full border border-white/[0.10] bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/85 inline-flex items-center gap-1.5">
                <AgentIcon iconKey={selected.agentIconKey} size={12} />
                {selected.agent}
              </span>
              <span className="rounded-full border border-white/[0.10] bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/85">
                {selected.workflow}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[12px] text-soft">
              <Clock className="size-3.5" />
              {fmtDateTime(selected.startedISO)}
              <Dropdown
                align="end"
                trigger={
                  <button className="ml-2 grid size-7 place-items-center rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]">
                    <MoreHorizontal className="size-3.5 text-white/80" />
                  </button>
                }
              >
                {(close) => (
                  <>
                    <DropdownItem
                      icon={<Copy />}
                      onClick={() => {
                        navigator.clipboard?.writeText(selected.id);
                        pushToast({ title: "Run ID copied" });
                        close();
                      }}
                    >
                      Copy run ID
                    </DropdownItem>
                    <DropdownItem
                      icon={<Download />}
                      onClick={() => {
                        downloadFile(`${selected.id}.json`, JSON.stringify(selected, null, 2));
                        pushToast({ title: "Run exported", variant: "success" });
                        close();
                      }}
                    >
                      Export run
                    </DropdownItem>
                  </>
                )}
              </Dropdown>
            </div>
          </div>

          <div className="p-5">
            <TraceTimeline steps={selected.steps} />
            {/* Tool call details */}
            <div className="mt-5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.06]">
                <div className="text-[12px] font-semibold text-white">Tool Calls</div>
                <span className="text-[11.5px] text-soft">{selected.toolCalls.length} calls</span>
              </div>
              <div>
                {selected.toolCalls.length === 0 && (
                  <div className="p-4 text-[12.5px] text-mute">No tool calls.</div>
                )}
                {selected.toolCalls.map((tc) => (
                  <div key={tc.id} className="border-b last:border-b-0 border-white/[0.05]">
                    <button className="flex w-full items-center justify-between px-3 py-2 hover:bg-white/[0.04]">
                      <div className="flex items-center gap-2">
                        <ChevronRight className="size-3.5 text-white/50" />
                        <span className="text-[12.5px] text-white font-mono">{tc.name}</span>
                        {tc.endpoint && (
                          <span className="text-[11px] text-mute font-mono truncate max-w-[420px]">{tc.endpoint}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <StatusBadge status={tc.status === "Success" ? "success" : "failed"} label={tc.status} />
                        <span className="text-[12px] text-soft tabular-nums">{tc.durationSec}s</span>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Logs panel */}
        <GlassCard className="col-span-12 lg:col-span-4" padded={false}>
          <div className="flex items-center gap-2 px-3 pt-3">
            {(["logs", "errors", "metadata"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setLogTab(t)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-[12px] capitalize",
                  logTab === t
                    ? "bg-white/[0.10] text-white"
                    : "text-white/60 hover:text-white hover:bg-white/[0.05]",
                )}
              >
                {t === "errors" ? `Errors (${selected.errors.length})` : t === "metadata" ? "Metadata" : "Logs"}
              </button>
            ))}
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
              <span className="size-1 rounded-full bg-emerald-400 live-dot" /> Live tail
            </span>
          </div>
          {logTab === "logs" && (
            <>
              <div className="flex items-center gap-2 px-3 pt-2">
                <Input
                  icon={<Search />}
                  size="sm"
                  placeholder="Search logs…"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  className="flex-1"
                />
                <Select
                  size="sm"
                  value={logLevel}
                  onChange={(v) => setLogLevel(v as typeof logLevel)}
                  options={[
                    { value: "all", label: "Level" },
                    { value: "INFO", label: "INFO" },
                    { value: "DEBUG", label: "DEBUG" },
                    { value: "WARN", label: "WARN" },
                    { value: "ERROR", label: "ERROR" },
                  ]}
                />
                <button
                  onClick={() => {
                    downloadFile(`${selected.id}-logs.json`, JSON.stringify(selected.logs, null, 2));
                    pushToast({ title: "Logs exported", variant: "success" });
                  }}
                  className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"
                >
                  <Download className="size-3.5 text-white/80" />
                </button>
              </div>
              <LogList logs={filteredLogs} />
            </>
          )}
          {logTab === "errors" && (
            <div className="p-3 space-y-2">
              {selected.errors.length === 0 && (
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 text-center text-[12.5px] text-soft">
                  No errors recorded.
                </div>
              )}
              {selected.errors.map((e, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-rose-400/25 bg-rose-500/10 p-3"
                >
                  <div className="flex items-center gap-2 text-[12.5px] font-semibold text-rose-200 font-mono">
                    {e.code}
                    <span className="text-[11px] text-rose-200/70">{e.ts}</span>
                  </div>
                  <div className="mt-1 text-[12px] text-rose-100/85">{e.message}</div>
                </div>
              ))}
            </div>
          )}
          {logTab === "metadata" && (
            <div className="p-3 space-y-1">
              {Object.entries(selected.metadata).map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-2 gap-2 rounded-lg bg-white/[0.03] border border-white/[0.06] px-3 py-1.5"
                >
                  <span className="text-[11.5px] text-mute font-mono">{k}</span>
                  <span className="text-[12px] text-white text-right truncate font-mono">{String(v)}</span>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      {/* Recent runs */}
      <GlassCard padded={false}>
        <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
          <div className="text-[13px] font-semibold tracking-tight text-white">Recent Runs</div>
          <Button
            size="sm"
            variant="soft"
            icon={<Download />}
            onClick={() => {
              downloadFile("runs.json", JSON.stringify(filteredRuns, null, 2));
              pushToast({ title: "Runs exported", variant: "success" });
            }}
          >
            Export
          </Button>
        </div>
        <DataTable
          rows={filteredRuns}
          rowKey={(r) => r.id}
          selectedKey={selected.id}
          onRowClick={(r) => select(r.id)}
          columns={
            [
              {
                key: "id",
                header: "Run ID",
                sortable: true,
                sortValue: (r) => r.id,
                render: (r) => (
                  <div className="flex items-center gap-2 font-mono text-[12.5px]">
                    {r.status === "Success" && <CheckCircle2 className="size-3.5 text-emerald-300" />}
                    {r.status === "Failed" && <XCircle className="size-3.5 text-rose-300" />}
                    {r.status === "Running" && <Loader2 className="size-3.5 text-cyan-300 animate-spin" />}
                    <span>{r.id}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigator.clipboard?.writeText(r.id);
                        pushToast({ title: "Copied" });
                      }}
                      className="text-white/40 hover:text-white"
                    >
                      <Copy className="size-3" />
                    </button>
                  </div>
                ),
              },
              {
                key: "agent",
                header: "Agent",
                sortable: true,
                sortValue: (r) => r.agent,
                render: (r) => (
                  <span className="inline-flex items-center gap-2">
                    <span className="grid size-6 place-items-center rounded-md border border-white/10 bg-white/[0.05]">
                      <AgentIcon iconKey={r.agentIconKey} size={12} />
                    </span>
                    {r.agent}
                  </span>
                ),
              },
              { key: "wf", header: "Workflow", sortable: true, sortValue: (r) => r.workflow, render: (r) => r.workflow },
              {
                key: "duration",
                header: "Duration",
                sortable: true,
                sortValue: (r) => r.durationSec,
                render: (r) => (r.durationSec === 0 ? "—" : `${Math.floor(r.durationSec / 60)}m ${Math.round(r.durationSec % 60).toString().padStart(2, "0")}s`),
              },
              { key: "tokens", header: "Tokens", sortable: true, sortValue: (r) => r.tokens, render: (r) => fmtCompact(r.tokens) },
              { key: "cost", header: "Cost", sortable: true, sortValue: (r) => r.cost, render: (r) => (r.cost === 0 ? "—" : fmtCurrency(r.cost)) },
              {
                key: "status",
                header: "Status",
                sortable: true,
                sortValue: (r) => r.status,
                render: (r) => (
                  <StatusBadge
                    status={r.status === "Success" ? "success" : r.status === "Failed" ? "failed" : "running"}
                    label={r.status}
                    pulsing={r.status === "Running"}
                  />
                ),
              },
              { key: "started", header: "Started At", sortable: true, sortValue: (r) => r.startedISO, render: (r) => fmtDateTime(r.startedISO) },
              {
                key: "more",
                header: "",
                width: "32px",
                render: (r) => (
                  <Dropdown
                    align="end"
                    trigger={
                      <button onClick={(e) => e.stopPropagation()} className="grid size-7 place-items-center rounded-md hover:bg-white/[0.06]">
                        <MoreHorizontal className="size-3.5 text-white/70" />
                      </button>
                    }
                  >
                    {(close) => (
                      <>
                        <DropdownItem icon={<Copy />} onClick={() => { navigator.clipboard?.writeText(r.id); pushToast({ title: "Run ID copied" }); close(); }}>
                          Copy run ID
                        </DropdownItem>
                        <DropdownItem icon={<Download />} onClick={() => { downloadFile(`${r.id}.json`, JSON.stringify(r, null, 2)); pushToast({ title: "Run exported", variant: "success" }); close(); }}>
                          Export run
                        </DropdownItem>
                        <DropdownItem icon={<PlayCircle />} onClick={() => { pushToast({ title: "Re-run queued" }); close(); }}>
                          Re-run
                        </DropdownItem>
                      </>
                    )}
                  </Dropdown>
                ),
              },
            ] as Column<Run>[]
          }
        />
      </GlassCard>
    </div>
  );
}

function TraceTimeline({ steps }: { steps: RunTraceStep[] }) {
  const total = steps.reduce((acc, s) => acc + s.durationSec, 0) || 1;
  let acc = 0;
  return (
    <div className="space-y-3">
      <div className="relative h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
        {steps.map((s, i) => {
          const start = (acc / total) * 100;
          acc += s.durationSec;
          const w = (s.durationSec / total) * 100;
          const color =
            s.status === "ok"
              ? "bg-emerald-400"
              : s.status === "error"
                ? "bg-rose-400"
                : s.status === "running"
                  ? "bg-cyan-400"
                  : "bg-white/15";
          return (
            <div
              key={i}
              className={cn("absolute top-0 bottom-0", color)}
              style={{ left: `${start}%`, width: `${Math.max(0.6, w)}%` }}
            />
          );
        })}
      </div>
      <div className="flex items-center gap-2 overflow-x-auto scroll-y pb-1">
        {steps.map((s) => {
          const Icon = stepIcons[s.name] ?? Box;
          const tone =
            s.status === "ok"
              ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
              : s.status === "error"
                ? "border-rose-400/40 bg-rose-500/15 text-rose-200"
                : s.status === "running"
                  ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-200"
                  : "border-white/10 bg-white/[0.03] text-white/55";
          return (
            <div key={s.id} className={cn("flex items-center gap-2 rounded-xl border px-2.5 py-1.5", tone)}>
              <Icon className="size-3.5" />
              <div className="leading-tight">
                <div className="text-[11.5px] font-semibold">{s.name}</div>
                <div className="text-[10.5px] opacity-80">
                  {s.durationSec}s {s.detail ? `· ${s.detail}` : s.count !== undefined ? `· ${s.count} calls` : ""}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LogList({ logs }: { logs: LogEntry[] }) {
  const colorMap = {
    INFO: "text-sky-300",
    DEBUG: "text-violet-300",
    WARN: "text-amber-300",
    ERROR: "text-rose-300",
  };
  return (
    <div className="font-mono text-[11.5px] p-3 max-h-[360px] overflow-y-auto scroll-y">
      {logs.length === 0 && (
        <div className="text-mute text-center py-6">No matching logs.</div>
      )}
      {logs.map((l, i) => (
        <div key={i} className="flex gap-3 py-0.5">
          <span className="text-mute shrink-0">{l.ts}</span>
          <span className={cn("shrink-0", colorMap[l.level])}>{l.level}</span>
          <span className="text-white/85">{l.message}</span>
        </div>
      ))}
    </div>
  );
}
