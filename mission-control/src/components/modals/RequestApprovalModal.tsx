import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Input, Select } from "../ui/Input";
import { useApp } from "../../store/app";
import { ShieldCheck } from "lucide-react";

export function RequestApprovalModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);
  const [reviewer, setReviewer] = useState("Content Team");
  const [reason, setReason] = useState("");

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-accent-purple" /> Request Approval
        </span>
      }
      description="Send this workflow change to a reviewer."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              pushToast({
                title: "Approval requested",
                description: `Sent to ${reviewer}.`,
                variant: "success",
              });
              closeModal();
            }}
          >
            Send Request
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Reviewer">
          <Select
            value={reviewer}
            onChange={setReviewer}
            className="w-full"
            options={[
              { value: "Content Team", label: "Content Team" },
              { value: "Security Lead", label: "Security Lead" },
              { value: "Engineering Manager", label: "Engineering Manager" },
              { value: "Emma Taylor", label: "Emma Taylor (Admin)" },
            ]}
          />
        </Field>
        <Field label="Reason / context">
          <Input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Optional notes for reviewer"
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
