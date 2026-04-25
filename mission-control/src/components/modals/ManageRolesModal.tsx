import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useApp } from "../../store/app";
import { roles } from "../../mock/security";
import { Users } from "lucide-react";

export function ManageRolesModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Users className="size-4 text-accent-blue" /> Roles
        </span>
      }
      description="Assign permissions and members to roles."
    >
      <div className="space-y-2">
        {roles.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5"
          >
            <div>
              <div className="text-[13px] font-semibold text-white">{r.name}</div>
              <div className="text-[12px] text-soft">{r.description}</div>
              <div className="text-[11.5px] text-mute mt-0.5">
                {r.members} members
              </div>
            </div>
            <Button
              size="sm"
              variant="soft"
              onClick={() =>
                pushToast({
                  title: "Editing role",
                  description: `${r.name} permissions opened.`,
                })
              }
            >
              Edit
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-end">
        <Button variant="ghost" onClick={closeModal}>
          Close
        </Button>
      </div>
    </Modal>
  );
}
