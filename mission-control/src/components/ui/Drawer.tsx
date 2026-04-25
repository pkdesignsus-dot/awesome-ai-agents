import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { cn } from "../../lib/cn";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side?: "right" | "left";
  width?: number;
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function Drawer({
  open,
  onClose,
  side = "right",
  width = 440,
  title,
  children,
  className,
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-midnight-950/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: side === "right" ? width : -width, opacity: 0.4 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: side === "right" ? width : -width, opacity: 0.2 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            className={cn(
              "absolute top-0 bottom-0 glass-strong shadow-glass overflow-hidden",
              side === "right" ? "right-0" : "left-0",
              className,
            )}
            style={{ width }}
          >
            {title && (
              <div className="flex items-center justify-between gap-3 border-b border-white/8 px-5 py-4">
                <div className="text-[14px] font-semibold tracking-tight text-white">
                  {title}
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-1.5 text-white/70 hover:bg-white/[0.08]"
                >
                  <X className="size-4" />
                </button>
              </div>
            )}
            <div className="h-full overflow-y-auto px-5 py-4 scroll-y" style={{ paddingBottom: 80 }}>
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
