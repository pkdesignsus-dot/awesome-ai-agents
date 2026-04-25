import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Select } from "../ui/Input";
import { useApp } from "../../store/app";
import { Workflow } from "lucide-react";

export function AssignWorkflowModal() {
  const closeModal = useApp((s) => s.closeModal);
  const workflows = useApp((s) => s.workflows);
  const agents = useApp((s) => s.agents);
  const pushToast = useApp((s) => s.pushToast);
  const modal = useApp((s) => s.modal);
  const initialAgent =
    (modal?.payload?.agentId as string) ?? useApp.getState().selectedAgentId ?? agents[0]?.id ?? "";
  const [agent, setAgent] = useState(initialAgent);
  const [wf, setWf] = useState(workflows[0]?.id ?? "");

  const onAssign = () => {
    const a = agents.find((x) => x.id === agent);
    const w = workflows.find((x) => x.id === wf);
    pushToast({
      title: "Workflow assigned",
      description: `${a?.name} → ${w?.name}`,
      variant: "success",
    });
    closeModal();
  };

  return (
    <Modal
      open
      onClose={closeModal}
      width="sm"
      title={
        <span className="flex items-center gap-2">
          <Workflow className="size-4 text-accent-blue" /> Assign Workflow
        </span>
      }
      description="Connect this agent to a workflow."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={onAssign}>
            Assign
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Agent">
          <Select
            value={agent}
            onChange={setAgent}
            className="w-full"
            options={agents.map((a) => ({ value: a.id, label: a.name }))}
          />
        </Field>
        <Field label="Workflow">
          <Select
            value={wf}
            onChange={setWf}
            className="w-full"
            options={workflows.map((w) => ({ value: w.id, label: w.name }))}
          />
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
