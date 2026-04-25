import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cloud,
  Crown,
  Database,
  Download,
  FileBox,
  FileText,
  Folder,
  Globe,
  MessageSquare,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Sparkles,
  Target,
} from "lucide-react";
import { GithubIcon } from "../components/ui/BrandIcons";
import { GlassCard } from "../components/ui/GlassCard";
import { MetricCard } from "../components/ui/MetricCard";
import { Button } from "../components/ui/Button";
import { useApp } from "../store/app";
import { sources, syncEvents, ingestionErrors } from "../mock/knowledge";
import { PageHeader } from "./PageHeader";
import { cn } from "../lib/cn";
import { fmtCompact, fmtPercent, fmtTimeAgo, downloadFile } from "../lib/format";
import { Dropdown, DropdownItem } from "../components/ui/Dropdown";
import { StatusBadge } from "../components/ui/StatusBadge";

const sourceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  drive: Cloud,
  notion: FileText,
  slack: MessageSquare,
  github: GithubIcon,
  web: Globe,
  pdf: FileBox,
};

export function KnowledgePage() {
  const collections = useApp((s) => s.collections);
  const selectedId = useApp((s) => s.selectedCollectionId);
  const select = useApp((s) => s.selectCollection);
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);
  const [syncing, setSyncing] = useState(false);
  const [reindexing, setReindexing] = useState(false);

  const selected = collections.find((c) => c.id === selectedId) ?? collections[0];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Knowledge"
        subtitle="Connected sources, retrieval health, and collection management."
      />

      <div className="grid grid-cols-12 gap-4">
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Total Documents"
          value={fmtCompact(collections.reduce((acc, c) => acc + c.documents, 0))}
          delta="+2,341"
          deltaTone="up"
          icon={<FileText />}
          iconBg="bg-sky-500/15 text-sky-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Synced Collections"
          value={collections.length}
          delta="+2"
          deltaTone="up"
          icon={<Folder />}
          iconBg="bg-violet-500/15 text-violet-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Retrieval Accuracy"
          value="92.6%"
          delta="+1.8%"
          deltaTone="up"
          icon={<Target />}
          iconBg="bg-cyan-500/15 text-cyan-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Last Sync Time"
          value="18m ago"
          caption="Automated"
          icon={<Clock />}
          iconBg="bg-emerald-500/15 text-emerald-300"
        />
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Collections list */}
        <GlassCard className="col-span-12 lg:col-span-3" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">Collections</div>
            <button
              onClick={() => openModal("add-source")}
              className="grid size-7 place-items-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"
            >
              <Plus className="size-3.5 text-white/85" />
            </button>
          </div>
          <div className="p-2">
            {collections.map((c) => (
              <button
                key={c.id}
                onClick={() => select(c.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors",
                  c.id === selectedId
                    ? "bg-white/[0.07] border border-white/[0.10]"
                    : "border border-transparent hover:bg-white/[0.05]",
                )}
              >
                <div className="grid size-8 place-items-center rounded-lg border border-white/10 bg-emerald-500/10 text-emerald-300">
                  <Folder className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] font-medium text-white truncate">{c.name}</span>
                    {c.primary && (
                      <Crown className="size-3 text-amber-300" />
                    )}
                  </div>
                  <div className="text-[11px] text-mute">{fmtCompact(c.documents)} docs</div>
                  <div className="text-[10.5px] text-soft mt-0.5">Updated {c.freshness}</div>
                </div>
                <span className="size-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
              </button>
            ))}
          </div>
          <div className="border-t border-white/[0.06] p-3">
            <button className="text-[12px] text-white/80 hover:text-white">View all collections →</button>
          </div>
        </GlassCard>

        {/* Selected collection details */}
        <GlassCard className="col-span-12 lg:col-span-9" padded={false}>
          <div className="flex items-center gap-3 p-4 border-b border-white/[0.06]">
            <div className="grid size-10 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <Folder className="size-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-semibold tracking-tight text-white">{selected.name}</span>
                {selected.primary && (
                  <span className="rounded-full bg-amber-500/15 text-amber-300 px-2 py-0.5 text-[10.5px]">Primary</span>
                )}
              </div>
              <div className="text-[12px] text-soft truncate">{selected.description}</div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                icon={<RefreshCw className={cn(syncing && "animate-spin")} />}
                loading={syncing}
                onClick={() => {
                  setSyncing(true);
                  setTimeout(() => {
                    setSyncing(false);
                    pushToast({
                      title: "Sync completed",
                      description: `${selected.name} synced successfully.`,
                      variant: "success",
                    });
                  }, 1100);
                }}
              >
                Sync Now
              </Button>
              <Button
                variant="secondary"
                size="sm"
                icon={<Sparkles className={cn(reindexing && "animate-pulse")} />}
                loading={reindexing}
                onClick={() => {
                  setReindexing(true);
                  setTimeout(() => {
                    setReindexing(false);
                    pushToast({
                      title: "Reindex completed",
                      description: `${selected.name} reindexed.`,
                      variant: "success",
                    });
                  }, 1500);
                }}
              >
                Reindex
              </Button>
              <Button
                variant="secondary"
                size="sm"
                icon={<Download />}
                onClick={() => {
                  downloadFile(`${selected.name}.json`, JSON.stringify(selected, null, 2));
                  pushToast({
                    title: "Collection exported",
                    description: `${selected.name} downloaded.`,
                    variant: "success",
                  });
                }}
              >
                Export Collection
              </Button>
              <Dropdown
                align="end"
                trigger={
                  <button className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]">
                    <MoreHorizontal className="size-4 text-white/80" />
                  </button>
                }
              >
                {(close) => (
                  <>
                    <DropdownItem onClick={() => { pushToast({ title: "Settings opened" }); close(); }}>
                      Settings
                    </DropdownItem>
                    <DropdownItem onClick={() => { pushToast({ title: "Permissions opened" }); close(); }}>
                      Permissions
                    </DropdownItem>
                    <DropdownItem danger onClick={() => { pushToast({ title: "Archive collection?", variant: "warning" }); close(); }}>
                      Archive
                    </DropdownItem>
                  </>
                )}
              </Dropdown>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 p-4 border-b border-white/[0.06]">
            <KV label="Documents" value={fmtCompact(selected.documents)} />
            <KV label="Chunks" value={fmtCompact(selected.chunks)} />
            <KV label="Embedding Model" value={selected.embeddingModel} mono />
            <KV label="Freshness" value={selected.freshness} accent="emerald" subtle="Excellent" />
            <KV label="Status" value={<StatusBadge status="synced" label="Synced" />} />
          </div>

          <div className="grid grid-cols-12 gap-4 p-4">
            <div className="col-span-12 lg:col-span-5 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5">
              <div className="flex items-center justify-between mb-2">
                <div className="text-[12.5px] font-semibold text-white">Top Queries</div>
                <button className="text-[11.5px] text-white/70 hover:text-white">View all</button>
              </div>
              <div className="space-y-1.5">
                {selected.topQueries.map((q) => (
                  <div key={q.q} className="flex items-center justify-between text-[12px]">
                    <span className="text-white/85 truncate">{q.q}</span>
                    <span className="text-mute tabular-nums">{q.count.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5">
              <div className="text-[12.5px] font-semibold text-white mb-2">Retrieval Metrics <span className="text-mute font-normal">(7d)</span></div>
              <Bar label="Retrieval Accuracy" value={selected.retrievalAccuracy} color="from-emerald-400 to-cyan-400" />
              <Bar label="Hit Rate" value={selected.hitRate} color="from-cyan-400 to-sky-400" />
              <Bar label="Mean Reciprocal Rank" value={selected.mrr} color="from-violet-400 to-fuchsia-400" />
              <Bar label="Coverage" value={selected.coverage} color="from-amber-400 to-rose-400" />
            </div>

            <div className="col-span-12 lg:col-span-3 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5">
              <div className="text-[12.5px] font-semibold text-white mb-2">Collection Health</div>
              <div className="flex items-center gap-3">
                <Donut value={selected.health} />
                <ul className="text-[11.5px] text-soft space-y-1">
                  <li className="inline-flex items-center gap-1.5"><CheckCircle2 className="size-3 text-emerald-300" /> No sync failures</li>
                  <li className="inline-flex items-center gap-1.5"><CheckCircle2 className="size-3 text-emerald-300" /> Chunks up to date</li>
                  <li className="inline-flex items-center gap-1.5"><CheckCircle2 className="size-3 text-emerald-300" /> Embeddings healthy</li>
                  <li className="inline-flex items-center gap-1.5"><CheckCircle2 className="size-3 text-emerald-300" /> Metadata valid</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="px-4 pb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[13px] font-semibold tracking-tight text-white">Connected Sources</div>
              <p className="text-[11.5px] text-soft">Manage and monitor your knowledge sources.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {sources.map((s) => {
                const Icon = sourceIcons[s.type as keyof typeof sourceIcons] ?? Database;
                return (
                  <button
                    key={s.id}
                    onClick={() => pushToast({ title: `${s.name} details opened` })}
                    className="text-left rounded-xl border border-white/10 bg-white/[0.03] p-3 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-8 place-items-center rounded-lg bg-white/[0.06] text-white/85">
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-semibold text-white truncate">{s.name}</div>
                        <div className="text-[11px] text-mute truncate">{fmtCompact(s.docs)} docs</div>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[11px] text-soft">{s.lastSyncAgo}</span>
                      <span className={cn("size-1.5 rounded-full", s.status === "ok" ? "bg-emerald-400" : s.status === "warn" ? "bg-amber-400" : "bg-rose-400")} />
                    </div>
                  </button>
                );
              })}
              <button
                onClick={() => openModal("add-source")}
                className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-3 hover:bg-white/[0.05]"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-white/[0.06] text-white/80">
                  <Plus className="size-4" />
                </span>
                <span className="mt-2 text-[12px] font-semibold text-white">Add Source</span>
                <span className="text-[10.5px] text-mute">Connect a new source</span>
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Recent sync events + ingestion errors */}
        <GlassCard className="col-span-12 lg:col-span-7" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">Recent Sync Events</div>
            <button className="text-[12px] text-white/80 hover:text-white">View all</button>
          </div>
          <div className="divide-y divide-white/[0.05]">
            {syncEvents.map((e) => (
              <div key={e.id} className="flex items-center gap-3 px-4 py-2.5">
                <CheckCircle2 className="size-4 text-emerald-300" />
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-medium text-white truncate">{e.source}</div>
                  <div className="text-[11.5px] text-mute">{e.message}</div>
                </div>
                <div className="text-[12px] text-soft truncate max-w-[260px] text-right">{e.delta}</div>
                <div className="text-[11.5px] text-mute w-12 text-right">{e.ago}</div>
                <button className="rounded-md p-1 text-white/50 hover:bg-white/[0.06]">
                  <MoreHorizontal className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-5" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">Ingestion Errors</div>
            <button className="text-[12px] text-white/80 hover:text-white">View all</button>
          </div>
          <div className="divide-y divide-white/[0.05]">
            {ingestionErrors.map((e) => (
              <div key={e.id} className="flex items-center gap-3 px-4 py-2.5">
                <AlertTriangle className="size-4 text-amber-300" />
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-medium text-white truncate">{e.source}</div>
                  <div className="text-[11.5px] text-mute">{e.detail}</div>
                </div>
                <span className="text-[12px] text-amber-300 truncate max-w-[200px]">{e.message}</span>
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() =>
                    pushToast({
                      title: "Retry queued",
                      description: e.source,
                      variant: "default",
                    })
                  }
                >
                  Retry
                </Button>
                <button className="rounded-md p-1 text-white/50 hover:bg-white/[0.06]">
                  <MoreHorizontal className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function KV({ label, value, mono, accent, subtle }: { label: string; value: React.ReactNode; mono?: boolean; accent?: "emerald"; subtle?: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-mute">{label}</div>
      <div className={cn("mt-0.5 text-[14px] font-semibold tracking-tight text-white", mono && "font-mono text-[13px]")}>
        {value}
      </div>
      {subtle && (
        <div className={cn("text-[11px]", accent === "emerald" ? "text-emerald-300" : "text-soft")}>
          {subtle}
        </div>
      )}
    </div>
  );
}

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="mb-2 last:mb-0">
      <div className="flex items-center justify-between text-[11.5px] text-soft mb-0.5">
        <span>{label}</span>
        <span className="text-white tabular-nums">{fmtPercent(value)}</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.07]">
        <div className={cn("h-full rounded-full bg-gradient-to-r", color)} style={{ width: `${value * 100}%` }} />
      </div>
    </div>
  );
}

function Donut({ value }: { value: number }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const off = c - (Math.min(100, value) / 100) * c;
  return (
    <div className="relative grid size-[88px] place-items-center">
      <svg width="88" height="88" viewBox="0 0 88 88">
        <defs>
          <linearGradient id="health-grad-2" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle cx="44" cy="44" r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
        <circle
          cx="44"
          cy="44"
          r={r}
          stroke="url(#health-grad-2)"
          strokeWidth="6"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
          transform="rotate(-90 44 44)"
          style={{ filter: "drop-shadow(0 0 6px rgba(52,211,153,0.5))" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-[18px] font-semibold tracking-tight text-white tabular-nums">{value}</div>
        <div className="text-[10px] text-mute">Excellent</div>
      </div>
    </div>
  );
}

void fmtTimeAgo;
