import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { useApp } from "../../store/app";
import { Workflow } from "lucide-react";
import { workflowTemplates } from "../../mock/workflows";

export function NewWorkflowModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);
  const [name, setName] = useState("");
  const [tpl, setTpl] = useState(workflowTemplates[0].id);

  const onCreate = () => {
    if (!name.trim()) return;
    pushToast({
      title: "Workflow created",
      description: `${name} is ready as a draft.`,
      variant: "success",
    });
    closeModal();
  };

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Workflow className="size-4 text-accent-blue" /> New Workflow
        </span>
      }
      description="Start from a template or build from scratch."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={onCreate} disabled={!name.trim()}>
            Create Draft
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Workflow name">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Quarterly Recap Pipeline"
          />
        </Field>
        <Field label="Template">
          <div className="grid grid-cols-2 gap-2">
            {workflowTemplates.map((t) => (
              <button
                key={t.id}
                onClick={() => setTpl(t.id)}
                className={`text-left rounded-xl border p-3 ${tpl === t.id ? "border-accent-blue/60 bg-accent-blue/10" : "border-white/10 bg-white/[0.04] hover:bg-white/[0.06]"}`}
              >
                <div className="text-[13px] font-semibold text-white">{t.name}</div>
                <div className="text-[12px] text-soft mt-0.5">{t.description}</div>
              </button>
            ))}
          </div>
        </Field>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-1 text-[12px] text-soft">{label}</div>
      {children}
    </label>
  );
}
