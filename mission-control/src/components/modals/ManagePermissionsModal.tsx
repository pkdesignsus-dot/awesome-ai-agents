import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Toggle } from "../ui/Input";
import { useApp } from "../../store/app";
import { useState } from "react";
import { Lock } from "lucide-react";

const perms = [
  { id: "read.agents", label: "Read agents", default: true },
  { id: "write.agents", label: "Write agents", default: true },
  { id: "run.workflows", label: "Run workflows", default: true },
  { id: "publish.prompts", label: "Publish prompts", default: false },
  { id: "rotate.keys", label: "Rotate API keys", default: false },
  { id: "manage.billing", label: "Manage billing", default: false },
  { id: "view.audit", label: "View audit log", default: true },
];

export function ManagePermissionsModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);
  const [state, setState] = useState<Record<string, boolean>>(
    () => Object.fromEntries(perms.map((p) => [p.id, p.default])),
  );

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Lock className="size-4 text-accent-purple" /> Environment Permissions
        </span>
      }
      description="Fine-grained controls for this environment."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              pushToast({
                title: "Permissions saved",
                variant: "success",
              });
              closeModal();
            }}
          >
            Save Permissions
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-2">
        {perms.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5"
          >
            <div>
              <div className="text-[13px] font-medium text-white">{p.label}</div>
              <div className="text-[11.5px] text-mute font-mono">{p.id}</div>
            </div>
            <Toggle
              checked={state[p.id]}
              onChange={(v) => setState({ ...state, [p.id]: v })}
            />
          </div>
        ))}
      </div>
    </Modal>
  );
}
