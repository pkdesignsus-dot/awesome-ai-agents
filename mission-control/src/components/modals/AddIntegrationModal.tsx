import { Modal } from "../ui/Modal";
import { useApp } from "../../store/app";
import { Plug, MessageSquare, FileText, Cloud, Database, Webhook, Briefcase } from "lucide-react";
import { GithubIcon, LinearIcon } from "../ui/BrandIcons";

const list = [
  { id: "slack", name: "Slack", icon: MessageSquare },
  { id: "notion", name: "Notion", icon: FileText },
  { id: "drive", name: "Google Drive", icon: Cloud },
  { id: "github", name: "GitHub", icon: GithubIcon as unknown as typeof Cloud },
  { id: "hubspot", name: "HubSpot", icon: Briefcase },
  { id: "linear", name: "Linear", icon: LinearIcon as unknown as typeof Cloud },
  { id: "postgres", name: "PostgreSQL", icon: Database },
  { id: "webhooks", name: "Webhooks", icon: Webhook },
];

export function AddIntegrationModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Plug className="size-4 text-accent-blue" /> Add Integration
        </span>
      }
      description="Connect a new app or service."
    >
      <div className="grid grid-cols-3 gap-2">
        {list.map((it) => {
          const Icon = it.icon;
          return (
            <button
              key={it.id}
              onClick={() => {
                pushToast({
                  title: "Integration added",
                  description: `${it.name} connection initiated.`,
                  variant: "success",
                });
                closeModal();
              }}
              className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-4 hover:bg-white/[0.07] transition-colors"
            >
              <div className="grid size-10 place-items-center rounded-lg bg-white/[0.06] text-white/90">
                <Icon className="size-5" />
              </div>
              <div className="text-[12.5px] font-medium text-white">{it.name}</div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
