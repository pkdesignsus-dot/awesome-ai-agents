import { type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { CommandPalette } from "./CommandPalette";
import { Toaster } from "../ui/Toaster";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { ModalRoot } from "../modals/ModalRoot";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-full w-full">
      <div className="app-bg" />
      <div className="flex h-full">
        <Sidebar />
        <main className="flex h-full min-w-0 flex-1 flex-col">
          <TopBar />
          <div className="flex-1 min-h-0 overflow-y-auto scroll-y px-6 py-5">
            {children}
          </div>
        </main>
      </div>
      <CommandPalette />
      <ModalRoot />
      <ConfirmDialog />
      <Toaster />
    </div>
  );
}
