import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  icon?: ReactNode;
  trailing?: ReactNode;
  size?: "sm" | "md";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, icon, trailing, size = "md", ...rest },
  ref,
) {
  return (
    <label
      className={cn(
        "group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04]",
        "px-3 transition-colors focus-within:border-white/25 focus-within:bg-white/[0.06]",
        size === "sm" ? "h-8 text-xs" : "h-10 text-[13px]",
        className,
      )}
    >
      {icon && (
        <span className="shrink-0 text-white/60 [&>svg]:size-4">{icon}</span>
      )}
      <input
        ref={ref}
        className={cn(
          "min-w-0 flex-1 bg-transparent text-white placeholder:text-white/40",
          "outline-none border-0 [appearance:none]",
        )}
        {...rest}
      />
      {trailing}
    </label>
  );
});

interface SelectProps {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  className?: string;
  size?: "sm" | "md";
  label?: string;
}

export function Select({
  value,
  onChange,
  options,
  className,
  size = "md",
  label,
}: SelectProps) {
  return (
    <div
      className={cn(
        "relative inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] px-3",
        "hover:bg-white/[0.06] transition-colors",
        size === "sm" ? "h-8 text-xs" : "h-10 text-[13px]",
        className,
      )}
    >
      {label && <span className="mr-2 text-soft">{label}</span>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-transparent pr-6 text-white outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-midnight-900 text-white">
            {o.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-2 size-3.5 text-white/60"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  size = "md",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  size?: "sm" | "md";
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn(
        "inline-flex items-center gap-2 select-none",
        size === "sm" ? "text-xs" : "text-[13px]",
      )}
      type="button"
    >
      <span
        className={cn(
          "relative inline-flex items-center rounded-full transition-colors",
          size === "sm" ? "h-4 w-7" : "h-5 w-9",
          checked
            ? "bg-gradient-to-r from-accent-blue to-accent-purple"
            : "bg-white/[0.10]",
        )}
      >
        <span
          className={cn(
            "absolute rounded-full bg-white shadow transition-all duration-200",
            size === "sm" ? "h-3 w-3 top-0.5" : "h-4 w-4 top-0.5",
            checked
              ? size === "sm"
                ? "left-3.5"
                : "left-4.5"
              : "left-0.5",
          )}
          style={{ left: checked ? (size === "sm" ? 14 : 18) : 2 }}
        />
      </span>
      {label && <span className="text-white/80">{label}</span>}
    </button>
  );
}

export function Slider({
  value,
  min = 0,
  max = 1,
  step = 0.01,
  onChange,
  className,
}: {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (v: number) => void;
  className?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className={cn("relative h-6 w-full select-none", className)}>
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-white/[0.10]" />
      <div
        className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple"
        style={{ width: `${pct}%` }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="relative h-6 w-full cursor-pointer appearance-none bg-transparent slider-thumb"
      />
      <style>{`
        .slider-thumb::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          height: 14px;
          width: 14px;
          border-radius: 9999px;
          background: white;
          box-shadow: 0 0 0 1px rgba(91,140,255,0.6), 0 0 12px rgba(91,140,255,0.5);
          cursor: pointer;
        }
        .slider-thumb::-moz-range-thumb {
          height: 14px;
          width: 14px;
          border: none;
          border-radius: 9999px;
          background: white;
          box-shadow: 0 0 0 1px rgba(91,140,255,0.6), 0 0 12px rgba(91,140,255,0.5);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
