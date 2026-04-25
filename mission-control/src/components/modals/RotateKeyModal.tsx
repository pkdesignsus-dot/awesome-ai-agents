import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useApp } from "../../store/app";
import { KeyRound, Copy, Check } from "lucide-react";
import { useState } from "react";

export function RotateKeyModal() {
  const closeModal = useApp((s) => s.closeModal);
  const modal = useApp((s) => s.modal);
  const pushToast = useApp((s) => s.pushToast);
  const keyName = (modal?.payload?.keyName as string) ?? "API Key";
  const [phase, setPhase] = useState<"confirm" | "done">("confirm");
  const [copied, setCopied] = useState(false);
  const newKey = "sk-ant-pro-" + Math.random().toString(36).slice(2, 18) + Date.now().toString(36).slice(-4);

  return (
    <Modal
      open
      onClose={closeModal}
      width="sm"
      title={
        <span className="flex items-center gap-2">
          <KeyRound className="size-4 text-amber-300" /> Rotate {keyName}
        </span>
      }
      description={
        phase === "confirm"
          ? "The previous key will be invalidated. This action cannot be undone."
          : "Copy this key now — it will not be shown again."
      }
      footer={
        phase === "confirm" ? (
          <>
            <Button variant="ghost" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setPhase("done");
                pushToast({
                  title: "Key rotated",
                  description: `${keyName} replaced.`,
                  variant: "success",
                });
              }}
            >
              Rotate Key
            </Button>
          </>
        ) : (
          <Button variant="primary" onClick={closeModal}>
            Done
          </Button>
        )
      }
    >
      {phase === "done" && (
        <div className="space-y-2">
          <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-3 font-mono text-[12.5px] text-white break-all">
            {newKey}
          </div>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(newKey);
              setCopied(true);
              setTimeout(() => setCopied(false), 1200);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] px-3 py-1.5 text-[12px] text-white"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy key"}
          </button>
        </div>
      )}
    </Modal>
  );
}
