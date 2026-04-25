import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  BookOpen,
  Download,
  LayoutDashboard,
  PlayCircle,
  Plug,
  Plus,
  RefreshCw,
  Search,
  Settings as SettingsIcon,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "../../store/app";
import { cn } from "../../lib/cn";
import type { PageId } from "../../types";
import { downloadFile } from "../../lib/format";

interface Command {
  id: string;
  title: string;
  group: "Navigate" | "Actions";
  icon: LucideIcon;
  hint?: string;
  run: () => void;
}

export function CommandPalette() {
  const modal = useApp((s) => s.modal);
  const closeModal = useApp((s) => s.closeModal);
  const setPage = useApp((s) => s.setPage);
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);
  const runs = useApp((s) => s.runs);

  const open = modal?.kind === "command-palette";
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const goto = (p: PageId) => {
    setPage(p);
    closeModal();
  };

  const commands: Command[] = useMemo(
    () => [
      { id: "go.overview", title: "Go to Overview", group: "Navigate", icon: LayoutDashboard, run: () => goto("overview") },
      { id: "go.agents", title: "Go to Agents", group: "Navigate", icon: Bot, run: () => goto("agents") },
      { id: "go.workflows", title: "Go to Workflows", group: "Navigate", icon: Workflow, run: () => goto("workflows") },
      { id: "go.runs", title: "Go to Runs", group: "Navigate", icon: PlayCircle, run: () => goto("runs") },
      { id: "go.knowledge", title: "Go to Knowledge", group: "Navigate", icon: BookOpen, run: () => goto("knowledge") },
      { id: "go.prompts", title: "Go to Prompt Studio", group: "Navigate", icon: Sparkles, run: () => goto("prompts") },
      { id: "go.analytics", title: "Go to Analytics", group: "Navigate", icon: BarChart3, run: () => goto("analytics") },
      { id: "go.integrations", title: "Go to Integrations", group: "Navigate", icon: Plug, run: () => goto("integrations") },
      { id: "go.security", title: "Go to Security", group: "Navigate", icon: ShieldCheck, run: () => goto("security") },
      { id: "go.settings", title: "Open Settings", group: "Navigate", icon: SettingsIcon, run: () => goto("settings") },
      {
        id: "act.new-agent",
        title: "Create New Agent",
        group: "Actions",
        icon: Plus,
        run: () => {
          openModal("new-agent");
        },
      },
      {
        id: "act.run-workflow",
        title: "Run Workflow",
        group: "Actions",
        icon: PlayCircle,
        run: () => {
          openModal("run-workflow");
        },
      },
      {
        id: "act.export",
        title: "Export Logs",
        group: "Actions",
        icon: Download,
        run: () => {
          downloadFile(
            "logs.json",
            JSON.stringify(runs, null, 2),
            "application/json",
          );
          pushToast({
            title: "Logs exported",
            description: `${runs.length} runs downloaded`,
            variant: "success",
          });
          closeModal();
        },
      },
      {
        id: "act.sync-kb",
        title: "Sync Knowledge Base",
        group: "Actions",
        icon: RefreshCw,
        run: () => {
          pushToast({
            title: "Sync started",
            description: "Knowledge base sync queued.",
            variant: "default",
          });
          closeModal();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [runs],
  );

  const filtered = q.trim()
    ? commands.filter((c) =>
        c.title.toLowerCase().includes(q.trim().toLowerCase()),
      )
    : commands;

  const grouped = filtered.reduce<Record<string, Command[]>>((acc, c) => {
    (acc[c.group] ||= []).push(c);
    return acc;
  }, {});

  useEffect(() => {
    setActive(0);
  }, [q]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        filtered[active]?.run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, active]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-midnight-950/60 backdrop-blur-md"
            onClick={closeModal}
          />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-[640px] glass-strong rounded-2xl shadow-glass overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 h-12 border-b border-white/10">
              <Search className="size-4 text-white/60" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Type a command or search…"
                className="flex-1 bg-transparent text-[14px] text-white placeholder:text-white/40 outline-none"
              />
              <kbd className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10.5px] text-white/70 font-mono">
                Esc
              </kbd>
            </div>
            <div className="max-h-[60vh] overflow-y-auto scroll-y p-2">
              {filtered.length === 0 && (
                <div className="px-4 py-6 text-center text-[13px] text-soft">
                  No results for "{q}"
                </div>
              )}
              {Object.entries(grouped).map(([group, items]) => (
                <div key={group} className="mb-2">
                  <div className="px-2 pt-2 pb-1 text-[10.5px] uppercase tracking-wider text-mute">
                    {group}
                  </div>
                  {items.map((c) => {
                    const idx = filtered.indexOf(c);
                    const isActive = idx === active;
                    const Icon = c.icon;
                    return (
                      <button
                        key={c.id}
                        onMouseEnter={() => setActive(idx)}
                        onClick={c.run}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left",
                          isActive ? "bg-white/[0.08]" : "hover:bg-white/[0.05]",
                        )}
                      >
                        <Icon className="size-4 text-white/75" />
                        <span className="flex-1 text-[13px] text-white">
                          {c.title}
                        </span>
                        <ArrowRight className="size-3.5 text-white/40" />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
