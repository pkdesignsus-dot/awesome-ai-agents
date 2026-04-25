import {
  Activity,
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Cloud,
  Database,
  FileText,
  Globe2,
  Lock,
  MessageSquare,
  MoreHorizontal,
  Plug,
  Plus,
  RefreshCw,
  ShieldCheck,
  Server,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { MetricCard } from "../components/ui/MetricCard";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Button } from "../components/ui/Button";
import { Dropdown, DropdownItem } from "../components/ui/Dropdown";
import { useApp } from "../store/app";
import { integrations, mcpServers } from "../mock/integrations";
import { PageHeader } from "./PageHeader";
import { GithubIcon } from "../components/ui/BrandIcons";

const vendorIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  slack: MessageSquare,
  notion: FileText,
  drive: Cloud,
  github: GithubIcon,
  hubspot: Briefcase,
  linear: Workflow,
  postgres: Database,
  webhooks: Webhook,
};

export function IntegrationsPage() {
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);

  const events = [
    { id: "ev1", icon: <CheckCircle2 className="size-3.5 text-emerald-300" />, message: "Slack reconnected automatically", ago: "12m ago" },
    { id: "ev2", icon: <ShieldCheck className="size-3.5 text-cyan-300" />, message: "GitHub scope upgraded by admin", ago: "1h ago" },
    { id: "ev3", icon: <AlertTriangle className="size-3.5 text-amber-300" />, message: "HubSpot rate-limit threshold exceeded", ago: "3h ago" },
    { id: "ev4", icon: <CheckCircle2 className="size-3.5 text-emerald-300" />, message: "Linear webhook signature rotated", ago: "1d ago" },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Integrations"
        subtitle="Manage connected apps, MCP/tool servers, and external systems."
        actions={
          <>
            <Button variant="secondary" icon={<RefreshCw />} onClick={() => pushToast({ title: "Sync queued for all integrations" })}>
              Sync All
            </Button>
            <Button variant="primary" icon={<Plus />} onClick={() => openModal("add-integration")}>
              Add Integration
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Connected Apps"
          value={integrations.filter((i) => i.status === "Connected").length}
          delta="+1"
          deltaTone="up"
          icon={<Plug />}
          iconBg="bg-violet-500/15 text-violet-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Healthy Connections"
          value="92%"
          delta="+3%"
          deltaTone="up"
          icon={<Activity />}
          iconBg="bg-emerald-500/15 text-emerald-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Pending Auth Issues"
          value={integrations.filter((i) => i.status === "Action Required").length}
          delta="−1"
          deltaTone="up"
          icon={<Lock />}
          iconBg="bg-amber-500/15 text-amber-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Security Score"
          value="86"
          delta="+2"
          deltaTone="up"
          icon={<ShieldCheck />}
          iconBg="bg-sky-500/15 text-sky-300"
        />
      </div>

      <GlassCard padded={false}>
        <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
          <div className="text-[13px] font-semibold tracking-tight text-white">Integrations</div>
          <button onClick={() => pushToast({ title: "Loaded full integration list" })} className="text-[12px] text-white/80 hover:text-white">
            View all integrations →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4">
          {integrations.map((it) => {
            const Icon = vendorIcons[it.vendorKey] ?? Globe2;
            const action = it.status === "Action Required";
            return (
              <div key={it.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-start gap-3">
                  <div className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-white/85">
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[13.5px] font-semibold text-white">{it.name}</span>
                      <Dropdown
                        align="end"
                        trigger={
                          <button className="ml-auto rounded-md p-1 text-white/60 hover:bg-white/[0.06]">
                            <MoreHorizontal className="size-3.5" />
                          </button>
                        }
                      >
                        {(close) => (
                          <>
                            <DropdownItem onClick={() => { openModal("manage-integration", { name: it.name }); close(); }}>
                              Manage
                            </DropdownItem>
                            <DropdownItem onClick={() => { pushToast({ title: "Sync queued", description: it.name }); close(); }}>
                              Sync now
                            </DropdownItem>
                            <DropdownItem danger onClick={() => { pushToast({ title: "Disconnected", description: it.name, variant: "warning" }); close(); }}>
                              Disconnect
                            </DropdownItem>
                          </>
                        )}
                      </Dropdown>
                    </div>
                    <div className="text-[11.5px] text-mute">{it.category}</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11.5px] text-soft">
                  <span>
                    {it.events?.toLocaleString() ?? "—"} events
                  </span>
                  <span>{it.lastEventAgo}</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <StatusBadge
                    status={action ? "action" : "connected"}
                    label={it.status}
                  />
                  <Button
                    size="sm"
                    variant={action ? "primary" : "soft"}
                    onClick={() =>
                      action
                        ? pushToast({
                            title: "Reconnect started",
                            description: it.name,
                            variant: "success",
                          })
                        : openModal("manage-integration", { name: it.name })
                    }
                  >
                    {action ? "Reconnect" : "Manage"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

      <div className="grid grid-cols-12 gap-4">
        {/* MCP servers */}
        <GlassCard className="col-span-12 lg:col-span-7" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div>
              <div className="text-[13px] font-semibold tracking-tight text-white">MCP / Server Connections</div>
              <div className="text-[11.5px] text-soft">Tool servers and gateways used by agents</div>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="primary" icon={<Plus />} onClick={() => openModal("add-server")}>
                Add Server
              </Button>
              <button className="text-[12px] text-white/80 hover:text-white" onClick={() => pushToast({ title: "Loaded all servers" })}>
                View all servers →
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4">
            {mcpServers.map((s) => (
              <div
                key={s.id}
                onClick={() =>
                  pushToast({ title: "Server details opened", description: s.name })
                }
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 cursor-pointer hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-white/85">
                      <Server className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-white">{s.name}</div>
                      <div className="text-[11.5px] text-mute font-mono truncate">{s.url}</div>
                    </div>
                  </div>
                  <StatusBadge
                    status={s.status === "Healthy" ? "healthy" : s.status === "Degraded" ? "degraded" : "down"}
                    label={s.status}
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-[11.5px] text-soft">
                  <Stat label="Latency" value={`${s.latencyMs}ms`} />
                  <Stat label="Tools" value={`${s.tools}`} />
                  <Stat label="Last ping" value={s.lastPingAgo} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent events */}
        <GlassCard className="col-span-12 lg:col-span-5" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">
              Recent Integration Events
            </div>
            <Zap className="size-3.5 text-white/50" />
          </div>
          <div>
            {events.map((e) => (
              <div key={e.id} className="flex items-center gap-3 px-4 py-2.5 border-b last:border-b-0 border-white/[0.05]">
                {e.icon}
                <div className="flex-1 min-w-0 text-[12.5px] text-white truncate">{e.message}</div>
                <div className="text-[11.5px] text-mute">{e.ago}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
      <div className="text-[10.5px] uppercase tracking-wider text-mute">{label}</div>
      <div className="text-[12.5px] text-white font-semibold tabular-nums">{value}</div>
    </div>
  );
}
