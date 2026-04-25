import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Loader2 } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "soft";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-accent-blue/90 to-accent-purple/90 text-white border border-white/20 shadow-glow hover:from-accent-blue hover:to-accent-purple",
  secondary:
    "bg-white/[0.06] text-white/90 border border-white/10 hover:bg-white/[0.10]",
  ghost:
    "bg-transparent text-white/80 hover:bg-white/[0.06] border border-transparent",
  danger:
    "bg-gradient-to-b from-rose-500/90 to-rose-600/90 text-white border border-white/15 hover:from-rose-500 hover:to-rose-600",
  soft:
    "bg-white/[0.04] text-white/80 border border-white/10 hover:bg-white/[0.08]",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
  md: "h-9 px-3.5 text-[13px] rounded-lg gap-2",
  lg: "h-11 px-5 text-sm rounded-xl gap-2",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
  iconRight?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant = "secondary",
    size = "md",
    loading,
    icon,
    iconRight,
    children,
    disabled,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center font-medium tracking-tight select-none",
        "transition-all duration-150 active:scale-[0.97]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {loading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        icon && <span className="shrink-0 [&>svg]:size-4">{icon}</span>
      )}
      {children}
      {iconRight && <span className="shrink-0 [&>svg]:size-4">{iconRight}</span>}
    </button>
  );
});
