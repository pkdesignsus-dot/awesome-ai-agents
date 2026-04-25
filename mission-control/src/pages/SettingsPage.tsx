import { useState } from "react";
import {
  AlertTriangle,
  Building2,
  CircleDollarSign,
  Database,
  Mail,
  Moon,
  Palette,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { Button } from "../components/ui/Button";
import { Input, Select, Toggle } from "../components/ui/Input";
import { useApp } from "../store/app";
import { PageHeader } from "./PageHeader";
import { cn } from "../lib/cn";

export function SettingsPage() {
  const workspace = useApp((s) => s.workspace);
  const setWorkspace = useApp((s) => s.setWorkspace);
  const pushToast = useApp((s) => s.pushToast);
  const confirm = useApp((s) => s.confirm);

  const [name, setName] = useState(workspace);
  const [logoColor, setLogoColor] = useState("blue");
  const [theme, setTheme] = useState<"midnight" | "obsidian" | "aurora">("midnight");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [slackAlerts, setSlackAlerts] = useState(false);
  const [defaultModel, setDefaultModel] = useState("Claude Sonnet 4.6");
  const [retention, setRetention] = useState("90");

  const onSave = () => {
    setWorkspace(name);
    pushToast({
      title: "Settings saved",
      description: "Workspace and preferences updated.",
      variant: "success",
    });
  };

  const onReset = () => {
    setName(workspace);
    setTheme("midnight");
    setEmailAlerts(true);
    setPushAlerts(true);
    setSlackAlerts(false);
    setDefaultModel("Claude Sonnet 4.6");
    setRetention("90");
    pushToast({ title: "Settings reset" });
  };

  const onDangerDelete = async () => {
    const ok = await confirm({
      title: "Delete workspace?",
      description: "This will permanently remove all agents, workflows, runs, and connected data. This cannot be undone.",
      confirmLabel: "Delete Workspace",
      variant: "danger",
    });
    if (ok) {
      pushToast({
        title: "Workspace deletion queued",
        description: "Demo only — no data was actually deleted.",
        variant: "warning",
      });
    }
  };

  const onWipeRuns = async () => {
    const ok = await confirm({
      title: "Wipe all runs and traces?",
      description: "Audit trails older than 7 days will be removed.",
      confirmLabel: "Wipe runs",
      variant: "danger",
    });
    if (ok) pushToast({ title: "Runs wiped (demo)", variant: "warning" });
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Settings"
        subtitle="Workspace and app configuration."
        actions={
          <>
            <Button variant="ghost" onClick={onReset}>
              Reset
            </Button>
            <Button variant="primary" icon={<Save />} onClick={onSave}>
              Save Settings
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        <GlassCard className="col-span-12 lg:col-span-7">
          <SectionHeader icon={<Building2 />} title="Workspace Profile" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Workspace name">
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="Workspace ID">
              <Input value="ws_acme_8a921" disabled />
            </Field>
            <Field label="Default region">
              <Select
                value="us-east-1"
                onChange={() => {}}
                className="w-full"
                options={[
                  { value: "us-east-1", label: "US East (Virginia)" },
                  { value: "us-west-2", label: "US West (Oregon)" },
                  { value: "eu-west-1", label: "EU (Ireland)" },
                ]}
              />
            </Field>
            <Field label="Default timezone">
              <Select
                value="America/New_York"
                onChange={() => {}}
                className="w-full"
                options={[
                  { value: "America/New_York", label: "America/New_York" },
                  { value: "America/Los_Angeles", label: "America/Los_Angeles" },
                  { value: "Europe/London", label: "Europe/London" },
                  { value: "Asia/Tokyo", label: "Asia/Tokyo" },
                ]}
              />
            </Field>
          </div>
          <Field label="Brand color" className="mt-3">
            <div className="flex items-center gap-2">
              {["blue", "purple", "cyan", "emerald", "rose"].map((c) => (
                <button
                  key={c}
                  onClick={() => setLogoColor(c)}
                  className={cn(
                    "size-8 rounded-lg border transition-all",
                    logoColor === c ? "ring-2 ring-white/40 scale-105" : "hover:scale-105",
                    {
                      blue: "bg-accent-blue/60",
                      purple: "bg-accent-purple/60",
                      cyan: "bg-accent-cyan/60",
                      emerald: "bg-emerald-400/60",
                      rose: "bg-rose-400/60",
                    }[c],
                  )}
                />
              ))}
            </div>
          </Field>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-5">
          <SectionHeader icon={<CircleDollarSign />} title="Billing" />
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[12.5px] text-soft">Current plan</div>
                <div className="text-[18px] font-semibold tracking-tight text-white">Enterprise</div>
              </div>
              <span className="rounded-full bg-emerald-500/15 text-emerald-300 px-2 py-0.5 text-[11px]">
                Active
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-[12px]">
              <Box k="Monthly cap" v="$25,000" />
              <Box k="Used (MTD)" v="$8,421" />
              <Box k="Remaining" v="$16,579" />
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-white/[0.07]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-purple"
                style={{ width: "33.7%" }}
              />
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Button size="sm" variant="soft" onClick={() => pushToast({ title: "Invoice downloaded" })}>
                Download invoice
              </Button>
              <Button size="sm" variant="soft" onClick={() => pushToast({ title: "Plan change requested" })}>
                Change plan
              </Button>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-6">
          <SectionHeader icon={<Palette />} title="Theme" />
          <div className="grid grid-cols-3 gap-2">
            {(["midnight", "obsidian", "aurora"] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTheme(t);
                  pushToast({ title: `Theme: ${t}` });
                }}
                className={cn(
                  "rounded-xl p-3 border text-left transition-all",
                  theme === t ? "border-accent-blue/60 bg-accent-blue/[0.08]" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]",
                )}
              >
                <div
                  className={cn(
                    "mb-2 h-12 rounded-lg",
                    {
                      midnight: "bg-gradient-to-br from-[#0a1024] via-[#172143] to-[#0a1024]",
                      obsidian: "bg-gradient-to-br from-black via-[#15151a] to-black",
                      aurora: "bg-gradient-to-br from-[#0b132b] via-[#1c2541] to-[#5bc0be]",
                    }[t],
                  )}
                />
                <div className="text-[12.5px] font-semibold text-white capitalize">{t}</div>
                <div className="text-[11px] text-mute">
                  {t === "midnight" && "Default · navy & purple"}
                  {t === "obsidian" && "Pure dark · subtle accents"}
                  {t === "aurora" && "Cool gradients"}
                </div>
              </button>
            ))}
          </div>
          <div className="mt-3 inline-flex items-center gap-2 text-[12px] text-soft">
            <Moon className="size-3.5" /> Theme syncs across devices.
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-6">
          <SectionHeader icon={<Mail />} title="Notifications" />
          <div className="space-y-2">
            <Row label="Email alerts" desc="Send important alerts to your inbox">
              <Toggle checked={emailAlerts} onChange={setEmailAlerts} />
            </Row>
            <Row label="Push notifications" desc="Browser push for live events">
              <Toggle checked={pushAlerts} onChange={setPushAlerts} />
            </Row>
            <Row label="Slack notifications" desc="Send a digest to #ops every morning">
              <Toggle checked={slackAlerts} onChange={setSlackAlerts} />
            </Row>
          </div>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-6">
          <SectionHeader icon={<Sparkles />} title="Default Model" />
          <Field label="Default model for new agents">
            <Select
              value={defaultModel}
              onChange={setDefaultModel}
              className="w-full"
              options={[
                { value: "Claude Opus 4.7", label: "Claude Opus 4.7 — best quality" },
                { value: "Claude Sonnet 4.6", label: "Claude Sonnet 4.6 — balanced" },
                { value: "Claude Haiku 4.5", label: "Claude Haiku 4.5 — fastest" },
              ]}
            />
          </Field>
          <Field label="Default temperature" className="mt-3">
            <Select
              value="0.4"
              onChange={() => {}}
              className="w-full"
              options={[
                { value: "0", label: "0.0 — deterministic" },
                { value: "0.2", label: "0.2 — focused" },
                { value: "0.4", label: "0.4 — balanced" },
                { value: "0.7", label: "0.7 — creative" },
              ]}
            />
          </Field>
        </GlassCard>

        <GlassCard className="col-span-12 lg:col-span-6">
          <SectionHeader icon={<Database />} title="Data Retention" />
          <Field label="Run logs retention (days)">
            <Select
              value={retention}
              onChange={setRetention}
              className="w-full"
              options={[
                { value: "7", label: "7 days" },
                { value: "30", label: "30 days" },
                { value: "90", label: "90 days" },
                { value: "180", label: "180 days" },
                { value: "365", label: "1 year" },
              ]}
            />
          </Field>
          <Field label="PII redaction" className="mt-3">
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 flex items-center justify-between">
              <div className="text-[12.5px] text-soft">
                Automatically redact emails, phone numbers, and credit cards from logs.
              </div>
              <Toggle checked onChange={() => pushToast({ title: "PII redaction toggled" })} />
            </div>
          </Field>
        </GlassCard>

        {/* Danger zone */}
        <GlassCard className="col-span-12 border border-rose-400/25 bg-rose-500/[0.04]">
          <div className="flex items-center gap-2 mb-2 text-rose-200">
            <AlertTriangle className="size-4" />
            <div className="text-[13px] font-semibold tracking-tight">Danger Zone</div>
          </div>
          <div className="text-[12.5px] text-soft mb-3">
            Destructive actions. Demo only — no data is actually removed.
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="danger" icon={<Trash2 />} onClick={onWipeRuns}>
              Wipe Runs &amp; Traces
            </Button>
            <Button variant="danger" icon={<Trash2 />} onClick={onDangerDelete}>
              Delete Workspace
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function SectionHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className="grid size-7 place-items-center rounded-lg bg-white/[0.05] border border-white/[0.08] text-white/85 [&>svg]:size-3.5">
        {icon}
      </span>
      <div className="text-[13px] font-semibold tracking-tight text-white">{title}</div>
    </div>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <div className="mb-1 text-[11.5px] text-soft">{label}</div>
      {children}
    </label>
  );
}

function Row({
  label,
  desc,
  children,
}: {
  label: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5">
      <div>
        <div className="text-[13px] font-medium text-white">{label}</div>
        <div className="text-[11.5px] text-soft">{desc}</div>
      </div>
      {children}
    </div>
  );
}

function Box({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg bg-white/[0.04] border border-white/[0.06] p-2">
      <div className="text-[10.5px] text-mute">{k}</div>
      <div className="text-[13px] font-semibold text-white tabular-nums">{v}</div>
    </div>
  );
}
