import { cn } from "../../lib/cn";

export type StatusKey =
  | "online"
  | "running"
  | "idle"
  | "busy"
  | "paused"
  | "success"
  | "failed"
  | "partial"
  | "warning"
  | "info"
  | "critical"
  | "draft"
  | "active"
  | "scheduled"
  | "healthy"
  | "degraded"
  | "down"
  | "connected"
  | "action"
  | "syncing"
  | "synced";

const map: Record<StatusKey, { dot: string; text: string; bg: string }> = {
  online: { dot: "bg-emerald-400", text: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-400/20" },
  running: { dot: "bg-cyan-400", text: "text-cyan-300", bg: "bg-cyan-500/10 border-cyan-400/20" },
  idle: { dot: "bg-white/40", text: "text-white/70", bg: "bg-white/5 border-white/10" },
  busy: { dot: "bg-amber-400", text: "text-amber-300", bg: "bg-amber-500/10 border-amber-400/20" },
  paused: { dot: "bg-white/40", text: "text-white/70", bg: "bg-white/5 border-white/10" },
  success: { dot: "bg-emerald-400", text: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-400/20" },
  failed: { dot: "bg-rose-400", text: "text-rose-300", bg: "bg-rose-500/10 border-rose-400/25" },
  partial: { dot: "bg-amber-400", text: "text-amber-300", bg: "bg-amber-500/10 border-amber-400/20" },
  warning: { dot: "bg-amber-400", text: "text-amber-300", bg: "bg-amber-500/10 border-amber-400/20" },
  info: { dot: "bg-sky-400", text: "text-sky-300", bg: "bg-sky-500/10 border-sky-400/20" },
  critical: { dot: "bg-rose-400", text: "text-rose-300", bg: "bg-rose-500/10 border-rose-400/25" },
  draft: { dot: "bg-white/40", text: "text-white/70", bg: "bg-white/5 border-white/10" },
  active: { dot: "bg-emerald-400", text: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-400/20" },
  scheduled: { dot: "bg-violet-400", text: "text-violet-300", bg: "bg-violet-500/10 border-violet-400/20" },
  healthy: { dot: "bg-emerald-400", text: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-400/20" },
  degraded: { dot: "bg-amber-400", text: "text-amber-300", bg: "bg-amber-500/10 border-amber-400/20" },
  down: { dot: "bg-rose-400", text: "text-rose-300", bg: "bg-rose-500/10 border-rose-400/25" },
  connected: { dot: "bg-emerald-400", text: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-400/20" },
  action: { dot: "bg-amber-400", text: "text-amber-300", bg: "bg-amber-500/10 border-amber-400/20" },
  syncing: { dot: "bg-cyan-400", text: "text-cyan-300", bg: "bg-cyan-500/10 border-cyan-400/20" },
  synced: { dot: "bg-emerald-400", text: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-400/20" },
};

export function StatusBadge({
  status,
  label,
  pulsing,
  className,
}: {
  status: StatusKey;
  label?: string;
  pulsing?: boolean;
  className?: string;
}) {
  const m = map[status] ?? map.idle;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium tracking-tight",
        m.bg,
        m.text,
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          m.dot,
          pulsing && "live-dot",
        )}
        style={{ color: m.dot }}
      />
      {label ?? status[0].toUpperCase() + status.slice(1)}
    </span>
  );
}

export function StatusDot({ status, pulsing }: { status: StatusKey; pulsing?: boolean }) {
  const m = map[status] ?? map.idle;
  return (
    <span
      className={cn("inline-block size-1.5 rounded-full", m.dot, pulsing && "live-dot")}
      style={{ color: m.dot }}
    />
  );
}
