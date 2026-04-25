import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { useApp } from "../../store/app";
import { Server } from "lucide-react";

export function AddServerModal() {
  const closeModal = useApp((s) => s.closeModal);
  const pushToast = useApp((s) => s.pushToast);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [token, setToken] = useState("");

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Server className="size-4 text-accent-blue" /> Add MCP Server
        </span>
      }
      description="Connect a new MCP or tool server."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={!name || !url}
            onClick={() => {
              pushToast({
                title: "Server connected",
                description: name,
                variant: "success",
              });
              closeModal();
            }}
          >
            Connect Server
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <label className="block">
          <div className="mb-1 text-[12px] text-soft">Server name</div>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Search MCP" />
        </label>
        <label className="block">
          <div className="mb-1 text-[12px] text-soft">URL</div>
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="mcp://internal/search" />
        </label>
        <label className="block">
          <div className="mb-1 text-[12px] text-soft">Auth token (optional)</div>
          <Input value={token} onChange={(e) => setToken(e.target.value)} placeholder="••••" type="password" />
        </label>
      </div>
    </Modal>
  );
}
