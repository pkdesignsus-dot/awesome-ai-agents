import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useApp } from "../../store/app";
import { GitCompare } from "lucide-react";

export function CompareOutputModal() {
  const closeModal = useApp((s) => s.closeModal);
  const modal = useApp((s) => s.modal);
  const a = (modal?.payload?.a as string) ?? "Previous output…";
  const b = (modal?.payload?.b as string) ?? "Latest output…";

  return (
    <Modal
      open
      onClose={closeModal}
      width="xl"
      title={
        <span className="flex items-center gap-2">
          <GitCompare className="size-4 text-accent-purple" /> Compare Output
        </span>
      }
      description="Side-by-side comparison of generations."
      footer={
        <Button variant="ghost" onClick={closeModal}>
          Close
        </Button>
      }
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
          <div className="text-[11.5px] uppercase tracking-wider text-mute mb-1">
            Previous
          </div>
          <pre className="whitespace-pre-wrap text-[12.5px] text-white/85">
            {a}
          </pre>
        </div>
        <div className="rounded-xl bg-accent-blue/[0.05] border border-accent-blue/30 p-3">
          <div className="text-[11.5px] uppercase tracking-wider text-accent-blue mb-1">
            Latest
          </div>
          <pre className="whitespace-pre-wrap text-[12.5px] text-white/90">
            {b}
          </pre>
        </div>
      </div>
    </Modal>
  );
}
