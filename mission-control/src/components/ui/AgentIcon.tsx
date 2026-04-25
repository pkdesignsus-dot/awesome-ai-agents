import {
  Bot,
  Bolt,
  CheckCircle2,
  ChartLine,
  PenTool,
  Search,
  Shield,
  User2,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../lib/cn";

const map: Record<string, LucideIcon> = {
  search: Search,
  chart: ChartLine,
  pen: PenTool,
  shield: Shield,
  user: User2,
  bolt: Bolt,
  check: CheckCircle2,
  workflow: Workflow,
  bot: Bot,
};

export function AgentIcon({
  iconKey,
  size = 18,
  className,
}: {
  iconKey: string;
  size?: number;
  className?: string;
}) {
  const Icon = map[iconKey] ?? Bot;
  return <Icon size={size} className={cn("text-white/85", className)} />;
}

export function AgentAvatar({
  iconKey,
  gradient,
  size = 36,
  className,
}: {
  iconKey: string;
  gradient: string;
  size?: number;
  className?: string;
}) {
  const Icon = map[iconKey] ?? Bot;
  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br",
        gradient,
        className,
      )}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 rounded-xl bg-white/[0.04]" />
      <Icon className="relative text-white/90" size={size * 0.55} />
    </div>
  );
}
