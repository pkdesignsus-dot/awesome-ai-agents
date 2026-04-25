import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Input, Select } from "../ui/Input";
import { useApp } from "../../store/app";
import { PencilLine } from "lucide-react";

export function EditAgentModal() {
  const closeModal = useApp((s) => s.closeModal);
  const modal = useApp((s) => s.modal);
  const agentId = (modal?.payload?.agentId as string) ?? useApp.getState().selectedAgentId;
  const agent = useApp((s) => s.agents.find((a) => a.id === agentId));
  const updateAgent = useApp((s) => s.updateAgent);
  const pushToast = useApp((s) => s.pushToast);

  const [name, setName] = useState(agent?.name ?? "");
  const [description, setDescription] = useState(agent?.description ?? "");
  const [model, setModel] = useState(agent?.model ?? "Claude Sonnet 4.6");
  const [permissions, setPermissions] = useState(agent?.permissions ?? "Standard Access");

  if (!agent) {
    return <Modal open onClose={closeModal} title="Edit Agent">Agent not found</Modal>;
  }

  const onSave = () => {
    updateAgent(agent.id, {
      name,
      description,
      model,
      permissions: permissions as typeof agent.permissions,
    });
    pushToast({ title: "Agent updated", description: name, variant: "success" });
    closeModal();
  };

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <PencilLine className="size-4 text-accent-purple" /> Edit Agent
        </span>
      }
      description={`Update settings for ${agent.name}`}
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={onSave}>
            Save Changes
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Name">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="Description">
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Model">
            <Select
              value={model}
              onChange={setModel}
              className="w-full"
              options={[
                { value: "Claude Opus 4.7", label: "Claude Opus 4.7" },
                { value: "Claude Sonnet 4.6", label: "Claude Sonnet 4.6" },
                { value: "Claude Haiku 4.5", label: "Claude Haiku 4.5" },
              ]}
            />
          </Field>
          <Field label="Permissions">
            <Select
              value={permissions}
              onChange={(v) => setPermissions(v as typeof permissions)}
              className="w-full"
              options={[
                { value: "Standard Access", label: "Standard Access" },
                { value: "Elevated", label: "Elevated" },
                { value: "Restricted", label: "Restricted" },
              ]}
            />
          </Field>
        </div>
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
