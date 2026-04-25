import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Input, Select } from "../ui/Input";
import { useApp } from "../../store/app";
import { Bot, FileText, Search, Shield, ChartLine, PenTool, User2, Workflow } from "lucide-react";
import type { Agent } from "../../types";

const iconChoices = [
  { key: "bot", icon: Bot },
  { key: "search", icon: Search },
  { key: "chart", icon: ChartLine },
  { key: "pen", icon: PenTool },
  { key: "shield", icon: Shield },
  { key: "user", icon: User2 },
  { key: "workflow", icon: Workflow },
  { key: "doc", icon: FileText },
];

export function NewAgentModal() {
  const closeModal = useApp((s) => s.closeModal);
  const addAgent = useApp((s) => s.addAgent);
  const pushToast = useApp((s) => s.pushToast);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [model, setModel] = useState("Claude Sonnet 4.6");
  const [capability, setCapability] = useState("Research");
  const [iconKey, setIconKey] = useState("bot");
  const [error, setError] = useState<string | null>(null);

  const onCreate = () => {
    if (!name.trim()) {
      setError("Agent name is required");
      return;
    }
    const agent: Agent = {
      id: `agt_${Date.now().toString(36)}`,
      name,
      avatarColor: "from-blue-500/40 to-purple-400/40",
      iconKey,
      status: "idle",
      model,
      toolsConnected: 0,
      toolKeys: [],
      currentTask: null,
      queueDepth: 0,
      description: description || "Custom Claude-powered agent.",
      permissions: "Standard Access",
      memoryUsedGB: 0.0,
      memoryTotalGB: 8,
      owner: "Emma Taylor",
      capability,
      lastActiveISO: new Date().toISOString(),
      recentRuns: [],
    };
    addAgent(agent);
    pushToast({
      title: "Agent created",
      description: `${name} is ready to be configured.`,
      variant: "success",
    });
    closeModal();
  };

  return (
    <Modal
      open
      onClose={closeModal}
      width="md"
      title={
        <span className="flex items-center gap-2">
          <Bot className="size-4 text-accent-blue" /> New Agent
        </span>
      }
      description="Configure a new Claude-powered agent."
      footer={
        <>
          <Button variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={onCreate}>
            Create Agent
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Agent name">
          <Input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
            placeholder="e.g. Strategy Researcher"
          />
        </Field>
        {error && <div className="text-[12px] text-rose-300">{error}</div>}
        <Field label="Description">
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What does this agent do?"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Default model">
            <Select
              value={model}
              onChange={setModel}
              className="w-full"
              options={[
                { value: "Claude Opus 4.7", label: "Claude Opus 4.7" },
                { value: "Claude Sonnet 4.6", label: "Claude Sonnet 4.6" },
                { value: "Claude Haiku 4.5", label: "Claude Haiku 4.5" },
              ]}
            />
          </Field>
          <Field label="Capability">
            <Select
              value={capability}
              onChange={setCapability}
              className="w-full"
              options={[
                { value: "Research", label: "Research" },
                { value: "Analytics", label: "Analytics" },
                { value: "Writing", label: "Writing" },
                { value: "Security", label: "Security" },
                { value: "Sales", label: "Sales" },
                { value: "Ops", label: "Ops" },
                { value: "Quality", label: "Quality" },
                { value: "Automation", label: "Automation" },
              ]}
            />
          </Field>
        </div>
        <Field label="Icon">
          <div className="flex flex-wrap gap-2">
            {iconChoices.map(({ key, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setIconKey(key)}
                className={`grid size-10 place-items-center rounded-lg border ${iconKey === key ? "border-accent-blue/60 bg-accent-blue/10" : "border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"}`}
              >
                <Icon className="size-4 text-white/85" />
              </button>
            ))}
          </div>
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
