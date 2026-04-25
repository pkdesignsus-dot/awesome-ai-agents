import { useApp } from "../../store/app";
import { Modal } from "./Modal";
import { Button } from "./Button";

export function ConfirmDialog() {
  const dlg = useApp((s) => s.confirmDialog);
  const resolve = useApp((s) => s.resolveConfirm);

  return (
    <Modal
      open={!!dlg}
      onClose={() => resolve(false)}
      title={dlg?.title}
      description={dlg?.description}
      width="sm"
      footer={
        <>
          <Button variant="ghost" onClick={() => resolve(false)}>
            Cancel
          </Button>
          <Button
            variant={dlg?.variant === "danger" ? "danger" : "primary"}
            onClick={() => resolve(true)}
          >
            {dlg?.confirmLabel ?? "Confirm"}
          </Button>
        </>
      }
    />
  );
}
