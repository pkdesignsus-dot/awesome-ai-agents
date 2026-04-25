import {
  Activity,
  BarChart3,
  Bot,
  BookOpen,
  ChevronDown,
  HeadphonesIcon,
  KeyRound,
  LayoutDashboard,
  PlayCircle,
  Plug,
  Settings as SettingsIcon,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "../../store/app";
import type { Environment, PageId } from "../../types";
import { cn } from "../../lib/cn";
import { Dropdown, DropdownItem } from "../ui/Dropdown";

interface NavItem {
  id: PageId;
  label: string;
  icon: LucideIcon;
}

const items: NavItem[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "agents", label: "Agents", icon: Bot },
  { id: "workflows", label: "Workflows", icon: Workflow },
  { id: "runs", label: "Runs", icon: PlayCircle },
  { id: "knowledge", label: "Knowledge", icon: BookOpen },
  { id: "prompts", label: "Prompt Studio", icon: Sparkles },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "integrations", label: "Integrations", icon: Plug },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

const envOptions: { value: Environment; label: string; tone: string }[] = [
  { value: "production", label: "Production", tone: "text-emerald-300" },
  { value: "staging", label: "Staging", tone: "text-amber-300" },
  { value: "development", label: "Development", tone: "text-sky-300" },
];

export function Sidebar() {
  const page = useApp((s) => s.page);
  const setPage = useApp((s) => s.setPage);
  const env = useApp((s) => s.environment);
  const setEnv = useApp((s) => s.setEnvironment);
  const pushToast = useApp((s) => s.pushToast);

  return (
    <aside className="flex h-full w-[224px] shrink-0 flex-col gap-3 px-3 py-4 border-r border-white/[0.05]">
      {/* Logo */}
      <button
        onClick={() => setPage("overview")}
        className="flex items-center gap-2.5 rounded-xl px-2 py-2 hover:bg-white/[0.04] transition-colors"
      >
        <div className="relative grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent-blue/35 to-accent-purple/35 border border-white/10">
          <Activity className="size-4 text-white" />
          <div className="absolute inset-0 rounded-lg bg-white/[0.06]" />
        </div>
        <div className="text-left">
          <div className="text-[14px] font-semibold tracking-tight leading-tight text-white">
            Mission Control
          </div>
          <div className="text-[11px] text-mute leading-tight">Claude Ops</div>
        </div>
      </button>

      {/* Nav */}
      <nav className="flex flex-col gap-0.5 mt-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={cn(
                "relative flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium tracking-tight",
                "transition-all duration-150",
                active
                  ? "text-white bg-white/[0.07]"
                  : "text-white/65 hover:text-white hover:bg-white/[0.04]",
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/[0.10]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {active && (
                <span className="absolute left-0 top-2 bottom-2 w-[2px] rounded-r-full bg-gradient-to-b from-accent-blue to-accent-purple shadow-[0_0_10px_2px_rgba(91,140,255,0.5)]" />
              )}
              <Icon className="relative size-4 shrink-0" />
              <span className="relative">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-2">
        {/* Env selector */}
        <Dropdown
          width={200}
          trigger={
            <div className="glass rounded-xl px-3 py-2.5 hover:bg-white/[0.06] transition-colors cursor-pointer">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <KeyRound className="size-4 text-white/80" />
                  <span className="absolute -right-1 -bottom-1 size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.4)]" />
                </div>
                <div className="flex-1">
                  <div className="text-[12px] font-semibold tracking-tight text-white capitalize leading-tight">
                    {env}
                  </div>
                  <div className="text-[10.5px] text-mute leading-tight">
                    Environment
                  </div>
                </div>
                <ChevronDown className="size-3.5 text-white/60" />
              </div>
            </div>
          }
        >
          {(close) => (
            <>
              {envOptions.map((opt) => (
                <DropdownItem
                  key={opt.value}
                  active={env === opt.value}
                  onClick={() => {
                    setEnv(opt.value);
                    pushToast({
                      title: `Switched to ${opt.label}`,
                      variant: "success",
                    });
                    close();
                  }}
                  icon={
                    <span className={cn("size-2 rounded-full", opt.tone.replace("text-", "bg-"))} />
                  }
                >
                  {opt.label}
                </DropdownItem>
              ))}
            </>
          )}
        </Dropdown>

        {/* Help card */}
        <button
          onClick={() =>
            pushToast({
              title: "Support center",
              description: "We've sent the support contact to your inbox.",
              variant: "default",
            })
          }
          className="glass-soft rounded-xl px-3 py-2.5 hover:bg-white/[0.06] transition-colors text-left"
        >
          <div className="flex items-center gap-2.5">
            <div className="grid size-8 place-items-center rounded-lg bg-white/[0.05] border border-white/10">
              <HeadphonesIcon className="size-4 text-white/85" />
            </div>
            <div>
              <div className="text-[12px] font-semibold tracking-tight text-white leading-tight">
                Need help?
              </div>
              <div className="text-[10.5px] text-mute leading-tight">
                Open support center
              </div>
            </div>
          </div>
        </button>
      </div>
    </aside>
  );
}
