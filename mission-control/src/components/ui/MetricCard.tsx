import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { GlassCard } from "./GlassCard";
import { ResponsiveContainer, AreaChart, Area, Tooltip } from "recharts";

interface MetricCardProps {
  label: string;
  value: ReactNode;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral";
  caption?: string;
  icon?: ReactNode;
  iconBg?: string;
  spark?: { x: number; y: number }[];
  sparkColor?: string;
  className?: string;
}

export function MetricCard({
  label,
  value,
  delta,
  deltaTone = "neutral",
  caption = "vs yesterday",
  icon,
  iconBg = "bg-accent-blue/15 text-accent-blue",
  spark,
  sparkColor = "#5b8cff",
  className,
}: MetricCardProps) {
  const tone =
    deltaTone === "up"
      ? "text-emerald-300"
      : deltaTone === "down"
        ? "text-rose-300"
        : "text-soft";

  return (
    <GlassCard className={cn("relative overflow-hidden", className)} padded={false}>
      <div className="flex flex-col gap-1 p-5">
        <div className="flex items-center gap-2 text-[12px] text-soft">
          {icon && (
            <span className={cn("rounded-lg p-1.5 [&>svg]:size-4", iconBg)}>
              {icon}
            </span>
          )}
          <span className="tracking-tight">{label}</span>
        </div>
        <div className="mt-1 text-[28px] font-semibold tracking-tight text-white tabular-nums">
          {value}
        </div>
        {delta && (
          <div className="text-[12px]">
            <span className={cn("font-medium", tone)}>{delta}</span>{" "}
            <span className="text-mute">{caption}</span>
          </div>
        )}
      </div>
      {spark && spark.length > 0 && (
        <div className="h-14 -mt-2 w-full">
          <ResponsiveContainer>
            <AreaChart data={spark} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id={`g-${label}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={sparkColor} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={sparkColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip
                cursor={{ stroke: "rgba(255,255,255,0.15)" }}
                contentStyle={{
                  background: "rgba(15,23,48,0.9)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 10,
                  fontSize: 12,
                  color: "white",
                }}
                formatter={(v) => [Number(v).toFixed(2), label]}
                labelFormatter={() => ""}
              />
              <Area
                type="monotone"
                dataKey="y"
                stroke={sparkColor}
                strokeWidth={1.8}
                fill={`url(#g-${label})`}
                isAnimationActive
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
