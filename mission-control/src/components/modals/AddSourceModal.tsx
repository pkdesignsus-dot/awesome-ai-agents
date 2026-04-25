import { Modal } from "../ui/Modal";
import { useApp } from "../../store/app";
import { BookOpen, Cloud, FileText, Globe, MessageSquare, FileBox, Database } from "lucide-react";
import { GithubIcon } from "../ui/BrandIcons";

const sources = [
  { id: "drive", name: "Google Drive", icon: Cloud },
  { id: "notion", name: "Notion", icon: FileText },
  { id: "slack", name: "Slack", icon: MessageSquare },
  { id: "github", name: "GitHub", icon: GithubIcon as unknown as typeof Cloud },
  { id: "web", name: "Web Crawl", icon: Globe },
  { id: "pdf", name: "PDF Upload", icon: FileBox },
  { id: "db", name: "Database", icon: Database },
];

export function AddSourceModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <BookOpen className="size-4 text-accent-blue" /> Add Knowledge Source
        </span>
      }
      description="Connect a new source for retrieval."
    >
      <div className="grid grid-cols-3 gap-2">
        {sources.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              onClick={() => {
                pushToast({
                  title: "Source connected",
                  description: `${s.name} sync started.`,
                  variant: "success",
                });
                closeModal();
              }}
              className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-4 hover:bg-white/[0.07] transition-colors"
            >
              <div className="grid size-10 place-items-center rounded-lg bg-white/[0.06] text-white/90">
                <Icon className="size-5" />
              </div>
              <div className="text-[12.5px] font-medium text-white">{s.name}</div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
