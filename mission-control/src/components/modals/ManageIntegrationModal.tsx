import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Toggle } from "../ui/Input";
import { useApp } from "../../store/app";
import { useState } from "react";
import { Settings2 } from "lucide-react";

export function ManageIntegrationModal() {
  const closeModal = useApp((s) => s.closeModal);
  const modal = useApp((s) => s.modal);
  const pushToast = useApp((s) => s.pushToast);
  const name = (modal?.payload?.name as string) ?? "Integration";
  const [autoSync, setAutoSync] = useState(true);
  const [forwardEvents, setForwardEvents] = useState(true);
  const [autoRetry, setAutoRetry] = useState(false);

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Settings2 className="size-4 text-accent-purple" />
          Manage {name}
        </span>
      }
      description="Configure scopes, sync, and event forwarding."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              pushToast({
                title: "Integration updated",
                description: name,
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
      <div className="space-y-3">
        <Row label="Auto sync" desc="Periodically pull new data">
          <Toggle checked={autoSync} onChange={setAutoSync} />
        </Row>
        <Row label="Forward events" desc="Stream events to agents">
          <Toggle checked={forwardEvents} onChange={setForwardEvents} />
        </Row>
        <Row label="Auto-retry on failure" desc="Retry transient errors automatically">
          <Toggle checked={autoRetry} onChange={setAutoRetry} />
        </Row>
      </div>
    </Modal>
  );
}

function Row({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
      <div>
        <div className="text-[13px] font-medium text-white">{label}</div>
        <div className="text-[12px] text-soft">{desc}</div>
      </div>
      {children}
    </div>
  );
}
