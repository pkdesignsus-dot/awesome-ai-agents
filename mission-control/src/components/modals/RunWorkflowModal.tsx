import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Select } from "../ui/Input";
import { useApp } from "../../store/app";
import { Workflow as WfIcon, Loader2, CheckCircle2 } from "lucide-react";

export function RunWorkflowModal() {
  const closeModal = useApp((s) => s.closeModal);
  const workflows = useApp((s) => s.workflows);
  const pushToast = useApp((s) => s.pushToast);
  const [wf, setWf] = useState(workflows[0]?.id ?? "");
  const [trigger, setTrigger] = useState("manual");
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");

  const onRun = () => {
    setPhase("running");
    setTimeout(() => {
      setPhase("done");
      pushToast({
        title: "Workflow run started",
        description: `${workflows.find((w) => w.id === wf)?.name} is now running.`,
        variant: "success",
      });
      setTimeout(() => closeModal(), 600);
    }, 1100);
  };

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <WfIcon className="size-4 text-accent-blue" /> Run Workflow
        </span>
      }
      description="Select a workflow and trigger to dispatch a new run."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={onRun} loading={phase === "running"} icon={phase === "done" ? <CheckCircle2 /> : phase === "running" ? <Loader2 /> : undefined}>
            {phase === "done" ? "Started" : "Run Now"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Field label="Workflow">
          <Select
            value={wf}
            onChange={setWf}
            options={workflows.map((w) => ({ value: w.id, label: w.name }))}
            className="w-full"
          />
        </Field>
        <Field label="Trigger">
          <Select
            value={trigger}
            onChange={setTrigger}
            options={[
              { value: "manual", label: "Manual" },
              { value: "schedule", label: "Schedule" },
              { value: "event", label: "Event" },
            ]}
            className="w-full"
          />
        </Field>
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 text-[12.5px] text-soft">
          The workflow will execute with default variables. Modify variables on
          the Workflows page before running.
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
