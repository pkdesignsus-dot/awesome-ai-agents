import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "../../lib/cn";

type Variant = "default" | "strong" | "soft";

export const GlassCard = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { variant?: Variant; padded?: boolean }
>(function GlassCard(
  { className, variant = "default", padded = true, ...rest },
  ref,
) {
  const base =
    variant === "strong"
      ? "glass-strong"
      : variant === "soft"
        ? "glass-soft"
        : "glass";
  return (
    <div
      ref={ref}
      className={cn(
        base,
        "rounded-2xl",
        padded && "p-5",
        "transition-shadow duration-200",
        className,
      )}
      {...rest}
    />
  );
});
