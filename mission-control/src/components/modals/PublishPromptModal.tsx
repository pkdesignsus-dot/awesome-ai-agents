import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useApp } from "../../store/app";
import { Send } from "lucide-react";
import { useState } from "react";

export function PublishPromptModal() {
  const closeModal = useApp((s) => s.closeModal);
  const agents = useApp((s) => s.agents);
  const pushToast = useApp((s) => s.pushToast);
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const count = Object.values(selected).filter(Boolean).length;

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Send className="size-4 text-accent-blue" /> Publish to Agents
        </span>
      }
      description="Push this prompt version to selected agents."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={count === 0}
            onClick={() => {
              pushToast({
                title: `Published to ${count} agent${count > 1 ? "s" : ""}`,
                variant: "success",
              });
              closeModal();
            }}
          >
            Publish
          </Button>
        </>
      }
    >
      <div className="space-y-2">
        {agents.map((a) => (
          <label
            key={a.id}
            className="flex cursor-pointer items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5 hover:bg-white/[0.05]"
          >
            <input
              type="checkbox"
              checked={!!selected[a.id]}
              onChange={(e) =>
                setSelected({ ...selected, [a.id]: e.target.checked })
              }
              className="size-4 rounded border-white/30 bg-transparent accent-accent-blue"
            />
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-white truncate">
                {a.name}
              </div>
              <div className="text-[11.5px] text-soft truncate">
                {a.model} · {a.capability}
              </div>
            </div>
          </label>
        ))}
      </div>
    </Modal>
  );
}
