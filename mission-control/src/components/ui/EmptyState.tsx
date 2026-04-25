import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center px-6 py-10",
        className,
      )}
    >
      {icon && (
        <div className="mb-3 rounded-2xl bg-white/[0.05] p-3 text-white/70 [&>svg]:size-6">
          {icon}
        </div>
      )}
      <div className="text-[14px] font-semibold tracking-tight text-white">
        {title}
      </div>
      {description && (
        <div className="mt-1 max-w-sm text-[13px] text-soft">{description}</div>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} />;
}
