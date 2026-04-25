import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  KeyRound,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { Button } from "../components/ui/Button";
import { Input, Select } from "../components/ui/Input";
import { useApp } from "../store/app";
import {
  apiKeys as initialKeys,
  roles,
  securityEvents,
  securityScore,
  sessions,
} from "../mock/security";
import { PageHeader } from "./PageHeader";
import { fmtTimeAgo } from "../lib/format";
import type { SecurityEvent } from "../types";
import { cn } from "../lib/cn";
import { DataTable, type Column } from "../components/ui/DataTable";

export function SecurityPage() {
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);
  const [keys, setKeys] = useState(initialKeys);
  const [auditQuery, setAuditQuery] = useState("");
  const [severityF, setSeverityF] = useState<"all" | "info" | "warn" | "critical">("all");

  const filteredEvents = useMemo(() => {
    let arr: SecurityEvent[] = securityEvents;
    if (severityF !== "all") arr = arr.filter((e) => e.severity === severityF);
    if (auditQuery.trim()) {
      const q = auditQuery.toLowerCase();
      arr = arr.filter(
        (e) =>
          e.message.toLowerCase().includes(q) ||
          e.actor.toLowerCase().includes(q) ||
          e.type.toLowerCase().includes(q),
      );
    }
    return arr;
  }, [auditQuery, severityF]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Security"
        subtitle="Access control, keys, audit logs, and risk monitoring."
        actions={
          <>
            <Button variant="secondary" icon={<Users />} onClick={() => openModal("manage-roles")}>
              Manage Roles
            </Button>
            <Button variant="secondary" icon={<Lock />} onClick={() => openModal("manage-permissions")}>
              Permissions
            </Button>
            <Button variant="primary" icon={<RefreshCw />} onClick={() => openModal("rotate-key", { keyName: keys[0].name })}>
              Rotate Key
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        {/* Score */}
        <GlassCard className="col-span-12 lg:col-span-4">
          <div className="flex items-center gap-4">
            <Donut value={securityScore} />
            <div className="flex-1">
              <div className="text-[13px] font-semibold tracking-tight text-white">Security Score</div>
              <div className="text-[12.5px] text-soft mt-0.5">Strong posture across keys, roles, and audit.</div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[11.5px]">
                <Score k="Identity" v="95" />
                <Score k="Keys" v="92" />
                <Score k="Network" v="84" />
                <Score k="Data" v="78" />
              </div>
            </div>
          </div>
        </GlassCard>

        {/* API Keys */}
        <GlassCard className="col-span-12 lg:col-span-8" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">API Keys</div>
            <Button
              size="sm"
              variant="primary"
              icon={<KeyRound />}
              onClick={() =>
                pushToast({
                  title: "Create key",
                  description: "Use the rotation flow to create a fresh key.",
                })
              }
            >
              New Key
            </Button>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {keys.map((k) => (
              <div key={k.id} className="flex items-center gap-3 px-4 py-3">
                <div className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.05]">
                  <KeyRound className="size-4 text-amber-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-white">{k.name}</div>
                  <div className="text-[11.5px] text-mute font-mono">{k.masked}</div>
                </div>
                <div className="text-right text-[11.5px] text-soft hidden md:block">
                  <div>{k.scope}</div>
                  <div className="text-mute">Last used {k.lastUsedAgo}</div>
                </div>
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() => {
                    setKeys((arr) =>
                      arr.map((x) => (x.id === k.id ? { ...x, rotatedISO: new Date().toISOString(), lastUsedAgo: "just now" } : x)),
                    );
                    openModal("rotate-key", { keyName: k.name });
                  }}
                >
                  Rotate
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    pushToast({
                      title: "Key revoked",
                      description: k.name,
                      variant: "warning",
                    })
                  }
                >
                  Revoke
                </Button>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Permissions */}
        <GlassCard className="col-span-12 lg:col-span-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold tracking-tight text-white">Environment Permissions</div>
            <Button size="sm" variant="soft" onClick={() => openModal("manage-permissions")}>
              Manage
            </Button>
          </div>
          <div className="space-y-2 text-[12.5px]">
            <PermRow label="Production: write to agents" allowed roles="Admin, Operator" />
            <PermRow label="Production: rotate keys" allowed roles="Admin" />
            <PermRow label="Staging: deploy prompts" allowed roles="Admin, Operator" />
            <PermRow label="Production: edit billing" denied roles="Admin only" />
          </div>
        </GlassCard>

        {/* Roles */}
        <GlassCard className="col-span-12 lg:col-span-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold tracking-tight text-white">Role-Based Access</div>
            <Button size="sm" variant="soft" onClick={() => openModal("manage-roles")}>
              Manage
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {roles.map((r) => (
              <div key={r.id} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                <div className="text-[13px] font-semibold text-white">{r.name}</div>
                <div className="text-[12px] text-soft">{r.description}</div>
                <div className="text-[11.5px] text-mute mt-1">{r.members} members</div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Audit Log */}
        <GlassCard className="col-span-12 lg:col-span-8" padded={false}>
          <div className="flex flex-wrap items-center justify-between gap-2 p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">Audit Log</div>
            <div className="flex items-center gap-2">
              <Input
                size="sm"
                icon={<Search />}
                placeholder="Search audit log…"
                value={auditQuery}
                onChange={(e) => setAuditQuery(e.target.value)}
                className="w-[260px]"
              />
              <Select
                size="sm"
                value={severityF}
                onChange={(v) => setSeverityF(v as typeof severityF)}
                options={[
                  { value: "all", label: "All severities" },
                  { value: "info", label: "Info" },
                  { value: "warn", label: "Warning" },
                  { value: "critical", label: "Critical" },
                ]}
              />
              <Button size="sm" variant="soft" icon={<Eye />} onClick={() => pushToast({ title: "Full audit table opened" })}>
                View Full Log
              </Button>
            </div>
          </div>
          <DataTable
            rows={filteredEvents}
            rowKey={(e) => e.id}
            columns={
              [
                { key: "type", header: "Type", sortable: true, sortValue: (e) => e.type, render: (e) => <span className="font-semibold">{e.type}</span> },
                { key: "actor", header: "Actor", sortable: true, sortValue: (e) => e.actor, render: (e) => e.actor },
                {
                  key: "msg",
                  header: "Message",
                  render: (e) => (
                    <div className="flex items-center gap-2">
                      {e.severity === "critical" && <XCircle className="size-3.5 text-rose-300" />}
                      {e.severity === "warn" && <AlertTriangle className="size-3.5 text-amber-300" />}
                      {e.severity === "info" && <CheckCircle2 className="size-3.5 text-emerald-300" />}
                      <span className="text-white/90">{e.message}</span>
                    </div>
                  ),
                },
                { key: "when", header: "When", sortable: true, sortValue: (e) => e.ago, render: (e) => e.ago + " ago" },
              ] as Column<SecurityEvent>[]
            }
          />
        </GlassCard>

        {/* Sessions */}
        <GlassCard className="col-span-12 lg:col-span-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold tracking-tight text-white">Active Sessions</div>
            <ShieldCheck className="size-3.5 text-white/50" />
          </div>
          <div className="space-y-2">
            {sessions.map((s) => (
              <div key={s.id} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                <div className="flex items-center justify-between">
                  <div className="text-[12.5px] font-semibold text-white">{s.user}</div>
                  <button
                    className="text-[11.5px] text-rose-300 hover:text-rose-200"
                    onClick={() =>
                      pushToast({
                        title: "Session revoked",
                        description: s.user,
                        variant: "warning",
                      })
                    }
                  >
                    Revoke
                  </button>
                </div>
                <div className="text-[11.5px] text-soft">{s.device}</div>
                <div className="text-[11px] text-mute">
                  {s.location} · {s.ip} · started {s.started}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Alert preferences (entry) */}
        <GlassCard className="col-span-12">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[13px] font-semibold tracking-tight text-white">Alert Preferences</div>
              <div className="text-[12.5px] text-soft">
                Choose which security and operational events trigger notifications.
              </div>
            </div>
            <Button size="md" variant="primary" onClick={() => openModal("configure-alerts")}>
              Configure Alerts
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function PermRow({
  label,
  allowed,
  denied,
  roles,
}: {
  label: string;
  allowed?: boolean;
  denied?: boolean;
  roles: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2">
      <div>
        <div className="text-white">{label}</div>
        <div className="text-[11.5px] text-mute">{roles}</div>
      </div>
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px]",
          allowed
            ? "bg-emerald-500/10 border-emerald-400/20 text-emerald-300"
            : denied
              ? "bg-rose-500/10 border-rose-400/20 text-rose-300"
              : "bg-white/[0.05] border-white/10 text-soft",
        )}
      >
        {allowed ? <CheckCircle2 className="size-3" /> : denied ? <XCircle className="size-3" /> : null}
        {allowed ? "Allowed" : denied ? "Denied" : "—"}
      </span>
    </div>
  );
}

function Donut({ value }: { value: number }) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <div className="relative grid size-[110px] place-items-center">
      <svg width="110" height="110" viewBox="0 0 110 110">
        <defs>
          <linearGradient id="sec-grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#5b8cff" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <circle cx="55" cy="55" r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
        <circle
          cx="55"
          cy="55"
          r={r}
          stroke="url(#sec-grad)"
          strokeWidth="8"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
          transform="rotate(-90 55 55)"
          style={{ filter: "drop-shadow(0 0 10px rgba(91,140,255,0.5))" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-[24px] font-semibold text-white tabular-nums">{value}</div>
        <div className="text-[10.5px] text-mute">/ 100</div>
      </div>
    </div>
  );
}

function Score({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg bg-white/[0.04] border border-white/[0.06] px-2.5 py-1.5">
      <div className="text-[10.5px] text-mute">{k}</div>
      <div className="text-[14px] text-white font-semibold tabular-nums">{v}</div>
    </div>
  );
}

void fmtTimeAgo;
