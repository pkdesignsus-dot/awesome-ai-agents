import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useApp } from "../../store/app";
import { Boxes, Search, ChartLine, PenTool, ShieldCheck, Globe, Database, GitBranch, Zap } from "lucide-react";

const stepTypes = [
  { id: "trigger", icon: Zap, name: "Trigger", desc: "Schedule, event, or webhook" },
  { id: "research", icon: Search, name: "Research", desc: "Search and gather sources" },
  { id: "analyze", icon: ChartLine, name: "Analyze", desc: "Synthesize trends and themes" },
  { id: "draft", icon: PenTool, name: "Draft", desc: "Generate content output" },
  { id: "review", icon: ShieldCheck, name: "Review", desc: "Approval gate" },
  { id: "publish", icon: Globe, name: "Publish", desc: "Send to channels" },
  { id: "tool", icon: Database, name: "Tool", desc: "Call external tool or API" },
  { id: "branch", icon: GitBranch, name: "Branch", desc: "Conditional fork" },
];

export function AddStepModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Boxes className="size-4 text-accent-purple" /> Add Step
        </span>
      }
      description="Choose a step to add to the workflow."
    >
      <div className="grid grid-cols-2 gap-2">
        {stepTypes.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              onClick={() => {
                pushToast({
                  title: "Step added",
                  description: `${s.name} step appended to workflow.`,
                  variant: "success",
                });
                closeModal();
              }}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left hover:bg-white/[0.07] transition-colors"
            >
              <div className="grid size-9 place-items-center rounded-lg bg-white/[0.05] text-white/85">
                <Icon className="size-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-white">
                  {s.name}
                </div>
                <div className="text-[12px] text-soft">{s.desc}</div>
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex justify-end">
        <Button variant="ghost" onClick={closeModal}>
          Close
        </Button>
      </div>
    </Modal>
  );
}
