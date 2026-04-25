import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Toggle } from "../ui/Input";
import { useApp } from "../../store/app";
import { useState } from "react";
import { BellRing } from "lucide-react";

const alertItems = [
  { id: "run.fail", label: "Run failure", default: true },
  { id: "spend.over", label: "Daily spend over budget", default: true },
  { id: "queue.high", label: "High queue depth", default: true },
  { id: "anomaly", label: "Security anomaly detected", default: true },
  { id: "kb.error", label: "Knowledge ingestion error", default: false },
];

export function ConfigureAlertsModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);
  const [state, setState] = useState<Record<string, boolean>>(
    () => Object.fromEntries(alertItems.map((a) => [a.id, a.default])),
  );

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <BellRing className="size-4 text-accent-purple" /> Alert Preferences
        </span>
      }
      description="Choose what to be notified about."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              pushToast({
                title: "Alert preferences saved",
                variant: "success",
              });
              closeModal();
            }}
          >
            Save
          </Button>
        </>
      }
    >
      <div className="space-y-2">
        {alertItems.map((a) => (
          <div
            key={a.id}
            className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5"
          >
            <div className="text-[13px] text-white">{a.label}</div>
            <Toggle
              checked={state[a.id]}
              onChange={(v) => setState({ ...state, [a.id]: v })}
            />
          </div>
        ))}
      </div>
    </Modal>
  );
}
