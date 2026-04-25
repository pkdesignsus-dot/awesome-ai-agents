import {
  Bell,
  ChevronDown,
  Search,
  CheckCheck,
  LogOut,
  Sparkles,
  UserCircle2,
  Building2,
} from "lucide-react";
import { useApp } from "../../store/app";
import { Dropdown, DropdownItem, DropdownSeparator } from "../ui/Dropdown";
import { cn } from "../../lib/cn";
import { useEffect } from "react";

const workspaces = [
  { id: "acme", name: "Acme AI Workspace" },
  { id: "northstar", name: "Northstar Labs" },
  { id: "atlas", name: "Atlas Robotics" },
];

export function TopBar() {
  const workspace = useApp((s) => s.workspace);
  const setWorkspace = useApp((s) => s.setWorkspace);
  const openModal = useApp((s) => s.openModal);
  const notifications = useApp((s) => s.notifications);
  const markAll = useApp((s) => s.markAllNotificationsRead);
  const dismissNotification = useApp((s) => s.dismissNotification);
  const pushToast = useApp((s) => s.pushToast);
  const setPage = useApp((s) => s.setPage);

  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openModal("command-palette");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openModal]);

  return (
    <header className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
      {/* Workspace */}
      <Dropdown
        width={240}
        trigger={
          <div className="glass rounded-xl pl-2 pr-3 py-1.5 hover:bg-white/[0.06] transition-colors cursor-pointer flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-accent-blue/40 to-accent-purple/40 border border-white/10">
              <Building2 className="size-3.5 text-white" />
            </div>
            <span className="text-[13px] font-semibold tracking-tight text-white">
              {workspace}
            </span>
            <ChevronDown className="size-3.5 text-white/60" />
          </div>
        }
      >
        {(close) => (
          <>
            {workspaces.map((w) => (
              <DropdownItem
                key={w.id}
                active={workspace === w.name}
                icon={<Building2 />}
                onClick={() => {
                  setWorkspace(w.name);
                  pushToast({
                    title: `Switched to ${w.name}`,
                    variant: "success",
                  });
                  close();
                }}
              >
                {w.name}
              </DropdownItem>
            ))}
            <DropdownSeparator />
            <DropdownItem
              icon={<Sparkles />}
              onClick={() => {
                pushToast({ title: "New workspace flow coming soon" });
                close();
              }}
            >
              New workspace…
            </DropdownItem>
          </>
        )}
      </Dropdown>

      {/* Command bar */}
      <button
        onClick={() => openModal("command-palette")}
        className="group relative mx-auto flex h-10 max-w-[640px] flex-1 items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3 hover:bg-white/[0.05] transition-colors"
      >
        <Search className="size-4 text-white/60" />
        <span className="text-[13px] text-white/50 flex-1 text-left">
          Search or type a command…
        </span>
        <kbd className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10.5px] text-white/70 font-mono">
          ⌘ K
        </kbd>
      </button>

      {/* System status */}
      <div className="glass rounded-full px-3 py-1.5 flex items-center gap-2">
        <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.4)] live-dot" />
        <span className="text-[12px] tracking-tight text-white/85">
          All systems synced
        </span>
      </div>

      {/* Notifications */}
      <Dropdown
        align="end"
        width={360}
        trigger={
          <button className="relative grid size-10 place-items-center rounded-xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.06]">
            <Bell className="size-4 text-white/85" />
            {unread > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-[18px] h-[18px] place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-[0_0_8px_2px_rgba(244,63,94,0.5)]">
                {unread}
              </span>
            )}
          </button>
        }
      >
        {(close) => (
          <div className="w-full">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <div className="text-[13px] font-semibold tracking-tight text-white">
                Notifications
              </div>
              <button
                className="text-[11px] text-white/70 hover:text-white inline-flex items-center gap-1"
                onClick={() => {
                  markAll();
                }}
              >
                <CheckCheck className="size-3.5" /> Mark all read
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto scroll-y">
              {notifications.length === 0 && (
                <div className="px-3 py-6 text-center text-[13px] text-soft">
                  You're all caught up.
                </div>
              )}
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={cn(
                    "group flex items-start gap-2 rounded-lg px-2.5 py-2 hover:bg-white/[0.06]",
                    !n.read && "bg-white/[0.02]",
                  )}
                >
                  <span
                    className={cn(
                      "mt-1.5 size-1.5 rounded-full",
                      n.level === "critical" && "bg-rose-400",
                      n.level === "warn" && "bg-amber-400",
                      n.level === "info" && "bg-sky-400",
                      n.level === "success" && "bg-emerald-400",
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] font-medium text-white truncate">
                      {n.title}
                    </div>
                    <div className="text-[11.5px] text-soft line-clamp-2">
                      {n.message}
                    </div>
                    <div className="mt-0.5 text-[10.5px] text-mute">
                      {n.ago} ago
                    </div>
                  </div>
                  <button
                    onClick={() => dismissNotification(n.id)}
                    className="text-[11px] text-white/50 opacity-0 group-hover:opacity-100"
                  >
                    Dismiss
                  </button>
                </div>
              ))}
            </div>
            <DropdownSeparator />
            <DropdownItem
              icon={<Bell />}
              onClick={() => {
                setPage("settings");
                close();
              }}
            >
              Notification settings
            </DropdownItem>
          </div>
        )}
      </Dropdown>

      {/* User menu */}
      <Dropdown
        align="end"
        width={240}
        trigger={
          <div className="glass rounded-xl pl-1 pr-2.5 py-1 hover:bg-white/[0.06] transition-colors cursor-pointer flex items-center gap-2.5">
            <div className="size-8 rounded-lg bg-gradient-to-br from-rose-400/40 to-amber-300/30 border border-white/10 grid place-items-center text-[11px] font-semibold tracking-tight text-white">
              ET
            </div>
            <div className="text-left leading-tight">
              <div className="text-[12.5px] font-semibold tracking-tight text-white">
                Emma Taylor
              </div>
              <div className="text-[10.5px] text-mute">Admin</div>
            </div>
            <ChevronDown className="size-3.5 text-white/60" />
          </div>
        }
      >
        {(close) => (
          <>
            <DropdownItem
              icon={<UserCircle2 />}
              onClick={() => {
                pushToast({ title: "Profile" });
                close();
              }}
            >
              Profile
            </DropdownItem>
            <DropdownItem
              icon={<Sparkles />}
              onClick={() => {
                setPage("settings");
                close();
              }}
            >
              Workspace settings
            </DropdownItem>
            <DropdownSeparator />
            <DropdownItem
              icon={<LogOut />}
              danger
              onClick={() => {
                pushToast({
                  title: "Signed out",
                  description: "Demo only — no real sign out performed.",
                });
                close();
              }}
            >
              Sign out
            </DropdownItem>
          </>
        )}
      </Dropdown>
    </header>
  );
}
