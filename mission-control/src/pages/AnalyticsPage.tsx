import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  CircleDollarSign,
  Coins,
  Download,
  Filter,
  TimerReset,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { GlassCard } from "../components/ui/GlassCard";
import { MetricCard } from "../components/ui/MetricCard";
import { Button } from "../components/ui/Button";
import { Select } from "../components/ui/Input";
import { useApp } from "../store/app";
import {
  costByAgent,
  insights,
  latencyDistribution,
  modelMix,
  spendOverTime,
  successByWorkflow,
  toolFrequency,
} from "../mock/analytics";
import { PageHeader } from "./PageHeader";
import { downloadFile, fmtCompact, fmtCurrency, fmtPercent } from "../lib/format";

const tooltipStyle = {
  background: "rgba(15,23,48,0.92)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 10,
  fontSize: 12,
  color: "white",
  padding: "8px 10px",
};

export function AnalyticsPage() {
  const setPage = useApp((s) => s.setPage);
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);
  const [range, setRange] = useState<"7d" | "30d" | "90d">("30d");
  const [agentSort, setAgentSort] = useState<"cost" | "runs">("cost");
  const [toolSort, setToolSort] = useState<"calls" | "name">("calls");

  const cap = range === "7d" ? 7 : range === "30d" ? 30 : 30;
  const trimmed = useMemo(() => spendOverTime.slice(-cap), [cap]);

  const sortedCost = useMemo(
    () =>
      [...costByAgent].sort((a, b) =>
        agentSort === "cost" ? b.cost - a.cost : b.runs - a.runs,
      ),
    [agentSort],
  );

  const sortedTools = useMemo(
    () =>
      [...toolFrequency].sort((a, b) =>
        toolSort === "calls" ? b.calls - a.calls : a.tool.localeCompare(b.tool),
      ),
    [toolSort],
  );

  const exportReport = () => {
    const report = {
      range,
      generatedAt: new Date().toISOString(),
      summary: {
        spend: 8421.42,
        tokens: 412_000_000,
        successRate: 0.986,
        avgLatency: 1.42,
      },
      spendOverTime: trimmed,
      modelMix,
      costByAgent: sortedCost,
      toolFrequency: sortedTools,
      successByWorkflow,
      latencyDistribution,
    };
    downloadFile("analytics-report.json", JSON.stringify(report, null, 2));
    pushToast({
      title: "Report exported",
      description: "analytics-report.json downloaded",
      variant: "success",
    });
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Analytics"
        subtitle="Track performance, spend, optimization, and operational insights."
        actions={
          <>
            <Select
              size="sm"
              value={range}
              onChange={(v) => setRange(v as typeof range)}
              options={[
                { value: "7d", label: "Last 7 days" },
                { value: "30d", label: "Last 30 days" },
                { value: "90d", label: "Last 90 days" },
              ]}
            />
            <Button variant="soft" size="md" icon={<Filter />} onClick={() => openModal("filters")}>
              Filters
            </Button>
            <Button variant="primary" size="md" icon={<Download />} onClick={exportReport}>
              Export Report
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Total Spend"
          value="$8,421.42"
          delta="-4.7%"
          deltaTone="up"
          icon={<CircleDollarSign />}
          iconBg="bg-cyan-500/15 text-cyan-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Tokens Used"
          value="412M"
          delta="+8.4%"
          deltaTone="neutral"
          icon={<Coins />}
          iconBg="bg-violet-500/15 text-violet-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Success Rate"
          value="98.6%"
          delta="+1.2%"
          deltaTone="up"
          icon={<CheckCircle2 />}
          iconBg="bg-emerald-500/15 text-emerald-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Avg Latency"
          value="1.42s"
          delta="-0.18s"
          deltaTone="up"
          icon={<TimerReset />}
          iconBg="bg-sky-500/15 text-sky-300"
        />
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Spend over time */}
        <GlassCard className="col-span-12 lg:col-span-8">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[13px] font-semibold tracking-tight text-white">Spend Over Time</div>
              <div className="text-[11.5px] text-soft">Daily spend in USD ({range})</div>
            </div>
            <span className="rounded-full bg-emerald-500/15 text-emerald-300 px-2 py-0.5 text-[11px]">
              -4.7% vs prev period
            </span>
          </div>
          <div className="h-[260px] -mx-2">
            <ResponsiveContainer>
              <AreaChart data={trimmed} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="spend-grad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#5b8cff" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#5b8cff" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tokens-grad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" />
                <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="spend" stroke="#5b8cff" strokeWidth={2} fill="url(#spend-grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Model mix */}
        <GlassCard className="col-span-12 lg:col-span-4">
          <div className="text-[13px] font-semibold tracking-tight text-white mb-2">
            Model Mix by Spend
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={modelMix}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={84}
                  paddingAngle={3}
                  stroke="none"
                >
                  {modelMix.map((m) => (
                    <Cell key={m.name} fill={m.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => fmtCurrency(Number(v))} />
                <Legend
                  verticalAlign="bottom"
                  align="left"
                  iconType="circle"
                  wrapperStyle={{ fontSize: 11.5, color: "rgba(255,255,255,0.7)" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Cost by agent */}
        <GlassCard className="col-span-12 lg:col-span-6" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">Cost by Agent</div>
            <Select
              size="sm"
              value={agentSort}
              onChange={(v) => setAgentSort(v as typeof agentSort)}
              options={[
                { value: "cost", label: "Sort by cost" },
                { value: "runs", label: "Sort by runs" },
              ]}
            />
          </div>
          <div className="p-4 space-y-2">
            {sortedCost.map((a) => {
              const max = Math.max(...sortedCost.map((x) => x[agentSort]));
              const w = (a[agentSort] / max) * 100;
              return (
                <div key={a.name}>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="text-white/85">{a.name}</span>
                    <span className="text-white tabular-nums">
                      {agentSort === "cost" ? fmtCurrency(a.cost) : `${a.runs} runs`}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-white/[0.07]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-purple"
                      style={{ width: `${w}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Tool calls */}
        <GlassCard className="col-span-12 lg:col-span-6" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">Tool Call Frequency</div>
            <Select
              size="sm"
              value={toolSort}
              onChange={(v) => setToolSort(v as typeof toolSort)}
              options={[
                { value: "calls", label: "Most called" },
                { value: "name", label: "Alphabetical" },
              ]}
            />
          </div>
          <div className="p-4 h-[280px]">
            <ResponsiveContainer>
              <BarChart data={sortedTools} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" />
                <YAxis dataKey="tool" type="category" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" width={130} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => fmtCompact(Number(v))} />
                <Bar dataKey="calls" fill="#22d3ee" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Success by workflow */}
        <GlassCard className="col-span-12 lg:col-span-6">
          <div className="text-[13px] font-semibold tracking-tight text-white mb-3">
            Success Rate by Workflow
          </div>
          <div className="space-y-2">
            {successByWorkflow.map((s) => (
              <div key={s.name}>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/85">{s.name}</span>
                  <span className="text-white tabular-nums">{fmtPercent(s.success)}</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-white/[0.07]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                    style={{ width: `${s.success * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Latency dist */}
        <GlassCard className="col-span-12 lg:col-span-6">
          <div className="text-[13px] font-semibold tracking-tight text-white mb-3">
            Latency Distribution
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer>
              <BarChart data={latencyDistribution}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="bucket" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" />
                <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} stroke="rgba(255,255,255,0.1)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" fill="#a78bfa" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Insights */}
        <GlassCard className="col-span-12">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold tracking-tight text-white">
              Insights & Recommendations
            </div>
            <Activity className="size-3.5 text-white/50" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {insights.map((i) => (
              <div
                key={i.id}
                className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-500/15 text-emerald-300 px-2 py-0.5 text-[11px]">
                    {i.impact}
                  </span>
                </div>
                <div className="mt-2 text-[13.5px] font-semibold text-white">{i.title}</div>
                <div className="text-[12.5px] text-soft mt-0.5">{i.detail}</div>
                <Button
                  size="sm"
                  variant="soft"
                  iconRight={<ArrowRight />}
                  className="mt-3"
                  onClick={() => {
                    setPage(i.targetPage as never);
                    pushToast({ title: "Navigating to recommendation source" });
                  }}
                >
                  View suggestion
                </Button>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
