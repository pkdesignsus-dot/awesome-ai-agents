import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Toggle } from "../ui/Input";
import { useApp } from "../../store/app";
import { useState } from "react";
import { Filter } from "lucide-react";

export function FiltersModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);
  const [success, setSuccess] = useState(true);
  const [failed, setFailed] = useState(true);
  const [running, setRunning] = useState(true);

  return (
    <Modal
      open
      onClose={closeModal}
      width="sm"
      title={
        <span className="flex items-center gap-2">
          <Filter className="size-4 text-accent-blue" /> Filters
        </span>
      }
      description="Refine displayed results"
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Reset
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              pushToast({ title: "Filters applied", variant: "success" });
              closeModal();
            }}
          >
            Apply
          </Button>
        </>
      }
    >
      <div className="space-y-2">
        <FilterRow label="Show Success" checked={success} onChange={setSuccess} />
        <FilterRow label="Show Failed" checked={failed} onChange={setFailed} />
        <FilterRow label="Show Running" checked={running} onChange={setRunning} />
      </div>
    </Modal>
  );
}

function FilterRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5">
      <div className="text-[13px] text-white">{label}</div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}
