import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useApp } from "../../store/app";
import { ShieldCheck, FileCheck2, Clock } from "lucide-react";
import { useState } from "react";

const pendingApprovals = [
  {
    id: "ap1",
    title: "Market Research Workflow",
    detail: "Awaiting Content Team approval before publish step",
    requested: "12 min ago",
    requester: "Research Agent",
  },
  {
    id: "ap2",
    title: "Customer Reply Draft",
    detail: "QA Reviewer flagged tone for human review",
    requested: "32 min ago",
    requester: "Content Writer",
  },
  {
    id: "ap3",
    title: "Vulnerability Scan Report",
    detail: "Security score dropped below threshold",
    requested: "1h ago",
    requester: "Security Agent",
  },
];

export function ReviewApprovalModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);
  const [items, setItems] = useState(pendingApprovals);

  const decide = (id: string, approved: boolean) => {
    setItems((arr) => arr.filter((a) => a.id !== id));
    pushToast({
      title: approved ? "Approval granted" : "Approval rejected",
      variant: approved ? "success" : "warning",
    });
  };

  return (
    <Modal
      open
      onClose={closeModal}
      width="lg"
      title={
        <span className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-accent-purple" />
          Review Approvals
        </span>
      }
      description={`${items.length} pending approvals waiting for your decision.`}
      footer={
        <Button variant="ghost" onClick={closeModal}>
          Close
        </Button>
      }
    >
      <div className="space-y-2">
        {items.length === 0 && (
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-6 text-center text-[13px] text-soft">
            All caught up. No pending approvals.
          </div>
        )}
        {items.map((a) => (
          <div
            key={a.id}
            className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5"
          >
            <div className="flex items-start gap-3">
              <div className="grid size-9 place-items-center rounded-lg bg-amber-500/15 text-amber-300">
                <FileCheck2 className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-semibold text-white">
                  {a.title}
                </div>
                <div className="text-[12.5px] text-soft mt-0.5">{a.detail}</div>
                <div className="mt-1 flex items-center gap-3 text-[11.5px] text-mute">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" /> {a.requested}
                  </span>
                  <span>· Requester: {a.requester}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 shrink-0">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => decide(a.id, true)}
                >
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() => decide(a.id, false)}
                >
                  Reject
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
