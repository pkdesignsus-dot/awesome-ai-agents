import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from "lucide-react";
import { useApp } from "../../store/app";
import { cn } from "../../lib/cn";

const variantStyles = {
  default: { icon: Info, color: "text-sky-300", border: "border-sky-400/25" },
  success: { icon: CheckCircle2, color: "text-emerald-300", border: "border-emerald-400/25" },
  error: { icon: XCircle, color: "text-rose-300", border: "border-rose-400/25" },
  warning: { icon: AlertTriangle, color: "text-amber-300", border: "border-amber-400/25" },
} as const;

export function Toaster() {
  const toasts = useApp((s) => s.toasts);
  const removeToast = useApp((s) => s.removeToast);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[360px] flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => {
          const v = variantStyles[t.variant ?? "default"];
          const Icon = v.icon;
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className={cn(
                "pointer-events-auto glass-strong rounded-xl px-3.5 py-3 shadow-glass",
                "border",
                v.border,
              )}
            >
              <div className="flex items-start gap-3">
                <Icon className={cn("size-4 mt-0.5", v.color)} />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-medium text-white">
                    {t.title}
                  </div>
                  {t.description && (
                    <div className="mt-0.5 text-[12px] text-soft">
                      {t.description}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => removeToast(t.id)}
                  className="rounded-md p-1 text-white/50 hover:bg-white/[0.06]"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
