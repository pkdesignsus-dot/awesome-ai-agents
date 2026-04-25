import { useState } from "react";
import {
  CheckCircle2,
  Copy,
  GitCompare,
  History,
  Loader2,
  PlayCircle,
  Plus,
  Save,
  Send,
  Sparkles,
  Star,
  Trash2,
  Variable,
} from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { MetricCard } from "../components/ui/MetricCard";
import { Button } from "../components/ui/Button";
import { Select, Slider } from "../components/ui/Input";
import { useApp } from "../store/app";
import { PageHeader } from "./PageHeader";
import { cn } from "../lib/cn";
import { fmtDateTime } from "../lib/format";

export function PromptsPage() {
  const prompts = useApp((s) => s.prompts);
  const selectedId = useApp((s) => s.selectedPromptId);
  const select = useApp((s) => s.selectPrompt);
  const openModal = useApp((s) => s.openModal);
  const pushToast = useApp((s) => s.pushToast);

  const sel = prompts.find((p) => p.id === selectedId) ?? prompts[0];
  const [draft, setDraft] = useState({
    template: sel.template,
    system: sel.systemInstructions,
  });
  const [model, setModel] = useState(sel.defaultModel);
  const [temperature, setTemperature] = useState(sel.defaultTemperature);
  const [outputFormat, setOutputFormat] = useState(sel.outputFormat);
  const [variables, setVariables] = useState(sel.variables);
  const [examples, setExamples] = useState(sel.examples);
  const [versions, setVersions] = useState(sel.versions);
  const [testInput, setTestInput] = useState(
    `{\n  "topic": "AI infrastructure",\n  "audience": "Executives"\n}`,
  );
  const [output, setOutput] = useState<string>("");
  const [score, setScore] = useState<number | null>(null);
  const [scoreBreakdown, setScoreBreakdown] = useState<{ label: string; value: number }[] | null>(null);
  const [running, setRunning] = useState(false);

  const switchTo = (id: string) => {
    const next = prompts.find((p) => p.id === id) ?? prompts[0];
    select(id);
    setDraft({ template: next.template, system: next.systemInstructions });
    setModel(next.defaultModel);
    setTemperature(next.defaultTemperature);
    setOutputFormat(next.outputFormat);
    setVariables(next.variables);
    setExamples(next.examples);
    setVersions(next.versions);
    setOutput("");
    setScore(null);
    setScoreBreakdown(null);
  };

  const onTest = () => {
    setRunning(true);
    setTimeout(() => {
      setOutput(
        outputFormat === "JSON"
          ? `{\n  "summary": "Q2 revenue up 18% YoY driven by enterprise expansion.",\n  "key_risks": ["infra spend", "Europe slowdown"],\n  "score": 0.92\n}`
          : `**Q2 Executive Summary**\n\n• Revenue grew 18% YoY to $42M, driven by enterprise expansion.\n• Net retention rose to 124%.\n• Margin pressure from infrastructure spend remains the top risk into Q3.\n\n_Sources: ${variables.length} variables resolved._`,
      );
      const breakdown = [
        { label: "Factuality", value: 0.94 },
        { label: "Tone", value: 0.91 },
        { label: "Completeness", value: 0.88 },
        { label: "Format", value: 0.95 },
      ];
      setScoreBreakdown(breakdown);
      const avg = breakdown.reduce((a, b) => a + b.value, 0) / breakdown.length;
      setScore(Math.round(avg * 100));
      setRunning(false);
    }, 900);
  };

  const onSave = () => {
    const v = `v${(versions.length + 3).toFixed(1).replace(/\.0$/, ".1")}`;
    const newVersion = {
      version: v,
      author: "Emma Taylor",
      note: "Manual save",
      score: score ?? 88,
      publishedISO: new Date().toISOString(),
    };
    setVersions([newVersion, ...versions]);
    pushToast({
      title: "New version saved",
      description: `${sel.name} ${v}`,
      variant: "success",
    });
  };

  const onApplySuggestions = () => {
    setDraft((d) => ({
      ...d,
      system:
        d.system + "\n\nAdditional guardrails: Always cite sources by name and never fabricate numbers.",
    }));
    pushToast({ title: "Suggestions applied", variant: "success" });
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Prompt Studio"
        subtitle="Design, test, version, and publish Claude prompts."
        actions={
          <>
            <Button variant="secondary" icon={<Save />} onClick={onSave}>
              Save Version
            </Button>
            <Button
              variant="secondary"
              icon={<GitCompare />}
              onClick={() =>
                openModal("compare-output", {
                  a: "Previous draft output…",
                  b: output || "Current preview output…",
                })
              }
            >
              Compare Output
            </Button>
            <Button
              variant="primary"
              icon={<Send />}
              onClick={() => openModal("publish-prompt")}
            >
              Publish to Agent
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Active Prompts"
          value={prompts.length}
          delta="+3"
          deltaTone="up"
          icon={<Sparkles />}
          iconBg="bg-violet-500/15 text-violet-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Test Success Rate"
          value="94.1%"
          delta="+1.6%"
          deltaTone="up"
          icon={<CheckCircle2 />}
          iconBg="bg-emerald-500/15 text-emerald-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Avg Response Quality"
          value="92"
          caption="of 100"
          delta="+2"
          deltaTone="up"
          icon={<Star />}
          iconBg="bg-amber-500/15 text-amber-300"
        />
        <MetricCard
          className="col-span-12 sm:col-span-6 lg:col-span-3"
          label="Prompt Versions"
          value={prompts.reduce((a, p) => a + p.versions.length, 0)}
          delta="+5 this week"
          deltaTone="neutral"
          icon={<History />}
          iconBg="bg-sky-500/15 text-sky-300"
        />
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Templates list */}
        <GlassCard className="col-span-12 lg:col-span-3" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">
              Prompt Templates
            </div>
            <button className="grid size-7 place-items-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]">
              <Plus className="size-3.5 text-white/85" />
            </button>
          </div>
          <div className="p-2">
            {prompts.map((p) => (
              <button
                key={p.id}
                onClick={() => switchTo(p.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors",
                  p.id === selectedId
                    ? "bg-white/[0.07] border border-white/[0.10]"
                    : "border border-transparent hover:bg-white/[0.05]",
                )}
              >
                <div className="grid size-8 place-items-center rounded-lg border border-white/10 bg-violet-500/10 text-violet-300">
                  <Sparkles className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-white truncate">{p.name}</div>
                  <div className="text-[11.5px] text-mute truncate">{p.category} · {p.version}</div>
                </div>
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Editor */}
        <GlassCard className="col-span-12 lg:col-span-5" padded={false}>
          <div className="flex items-center justify-between gap-2 p-4 border-b border-white/[0.06]">
            <div>
              <div className="text-[14px] font-semibold tracking-tight text-white">{sel.name}</div>
              <div className="text-[11.5px] text-soft">{sel.description}</div>
            </div>
            <div className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-white/80">
              {sel.version}
            </div>
          </div>
          <div className="p-4 space-y-3">
            <Section title="Variables" right={
              <button
                onClick={() => {
                  setVariables([...variables, { name: `var_${variables.length + 1}`, type: "String", example: "" }]);
                  pushToast({ title: "Variable added" });
                }}
                className="text-[11.5px] text-white/70 hover:text-white inline-flex items-center gap-1"
              >
                <Plus className="size-3" /> Add Variable
              </button>
            }>
              <div className="flex flex-wrap gap-1.5">
                {variables.map((v) => (
                  <span
                    key={v.name}
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11.5px] text-white/85"
                  >
                    <Variable className="size-3 text-white/60" />
                    <span className="font-mono">{v.name}</span>
                    <span className="text-mute">·</span>
                    <span className="text-mute">{v.type}</span>
                    <button
                      onClick={() => setVariables(variables.filter((x) => x.name !== v.name))}
                      className="ml-1 text-white/40 hover:text-rose-300"
                    >
                      <Trash2 className="size-3" />
                    </button>
                  </span>
                ))}
              </div>
            </Section>

            <Section title="System Instructions">
              <textarea
                value={draft.system}
                onChange={(e) => setDraft({ ...draft, system: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[12.5px] text-white outline-none focus:border-white/25 min-h-[110px] font-mono"
              />
            </Section>

            <Section title="Prompt Template">
              <textarea
                value={draft.template}
                onChange={(e) => setDraft({ ...draft, template: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[12.5px] text-white outline-none focus:border-white/25 min-h-[160px] font-mono"
              />
            </Section>

            <Section title="Examples" right={
              <button
                onClick={() => {
                  setExamples([...examples, { input: "{ … }", output: "Generated…" }]);
                  pushToast({ title: "Example added" });
                }}
                className="text-[11.5px] text-white/70 hover:text-white inline-flex items-center gap-1"
              >
                <Plus className="size-3" /> Add Example
              </button>
            }>
              {examples.length === 0 && <div className="text-[12px] text-mute">No examples yet.</div>}
              {examples.map((ex, i) => (
                <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-2.5 mb-1.5">
                  <div className="text-[11px] uppercase tracking-wider text-mute">Input</div>
                  <div className="font-mono text-[12px] text-white/85">{ex.input}</div>
                  <div className="text-[11px] uppercase tracking-wider text-mute mt-2">Output</div>
                  <div className="font-mono text-[12px] text-white/85">{ex.output}</div>
                </div>
              ))}
            </Section>
          </div>
        </GlassCard>

        {/* Live preview */}
        <GlassCard className="col-span-12 lg:col-span-4" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">Live Preview & Test</div>
            {score !== null && (
              <span className="rounded-full bg-emerald-500/15 text-emerald-200 px-2 py-0.5 text-[11.5px] font-semibold">
                Eval: {score}/100
              </span>
            )}
          </div>
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Field label="Model">
                <Select
                  value={model}
                  onChange={setModel}
                  className="w-full"
                  size="sm"
                  options={[
                    { value: "Claude Opus 4.7", label: "Claude Opus 4.7" },
                    { value: "Claude Sonnet 4.6", label: "Claude Sonnet 4.6" },
                    { value: "Claude Haiku 4.5", label: "Claude Haiku 4.5" },
                  ]}
                />
              </Field>
              <Field label="Output Format">
                <Select
                  value={outputFormat}
                  onChange={(v) => setOutputFormat(v as typeof outputFormat)}
                  className="w-full"
                  size="sm"
                  options={[
                    { value: "Text", label: "Text" },
                    { value: "Markdown", label: "Markdown" },
                    { value: "JSON", label: "JSON" },
                  ]}
                />
              </Field>
            </div>
            <Field label={`Temperature (${temperature.toFixed(2)})`}>
              <Slider value={temperature} min={0} max={1} step={0.01} onChange={setTemperature} />
            </Field>
            <Field label="Test input (JSON)">
              <textarea
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[12px] text-white outline-none focus:border-white/25 min-h-[88px] font-mono"
              />
            </Field>
            <Button
              variant="primary"
              size="md"
              icon={running ? <Loader2 /> : <PlayCircle />}
              loading={running}
              onClick={onTest}
              className="w-full"
            >
              {running ? "Generating…" : "Test Prompt"}
            </Button>

            <div className="rounded-xl bg-black/30 border border-white/[0.06] p-3 min-h-[120px]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] uppercase tracking-wider text-mute">Preview Output</span>
                {output && (
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(output);
                      pushToast({ title: "Output copied", variant: "success" });
                    }}
                    className="text-[11.5px] text-white/70 hover:text-white inline-flex items-center gap-1"
                  >
                    <Copy className="size-3" /> Copy
                  </button>
                )}
              </div>
              <pre className="whitespace-pre-wrap text-[12.5px] text-white/85 font-mono">{output || "Run a test to see Claude's response."}</pre>
            </div>

            {scoreBreakdown && (
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3">
                <div className="text-[11.5px] uppercase tracking-wider text-mute mb-2">Score Breakdown</div>
                {scoreBreakdown.map((b) => (
                  <div key={b.label} className="mb-1.5">
                    <div className="flex justify-between text-[11.5px]">
                      <span className="text-soft">{b.label}</span>
                      <span className="text-white tabular-nums">{Math.round(b.value * 100)}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.07]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                        style={{ width: `${b.value * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
                <Button
                  size="sm"
                  variant="soft"
                  className="mt-2 w-full"
                  icon={<Sparkles />}
                  onClick={onApplySuggestions}
                >
                  Apply Suggestions
                </Button>
              </div>
            )}
          </div>
        </GlassCard>

        {/* Version history */}
        <GlassCard className="col-span-12" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-semibold tracking-tight text-white">
              Version History
            </div>
            <span className="text-[11.5px] text-soft">{versions.length} versions</span>
          </div>
          <div>
            <table className="w-full text-[13px]">
              <thead>
                <tr className="text-left text-soft border-b border-white/[0.06]">
                  <Th>Version</Th>
                  <Th>Author</Th>
                  <Th>Note</Th>
                  <Th>Score</Th>
                  <Th>Published</Th>
                  <Th>Actions</Th>
                </tr>
              </thead>
              <tbody>
                {versions.map((v) => (
                  <tr key={v.version} className="border-b border-white/[0.05]">
                    <td className="px-4 py-2.5 font-mono">{v.version}</td>
                    <td className="px-4 py-2.5">{v.author}</td>
                    <td className="px-4 py-2.5 text-soft">{v.note}</td>
                    <td className="px-4 py-2.5">
                      <span className="rounded-md bg-emerald-500/15 text-emerald-200 px-1.5 py-0.5 text-[11.5px] font-semibold">
                        {v.score}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-soft">{fmtDateTime(v.publishedISO)}</td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="soft"
                          onClick={() => {
                            setVersions(versions.map((x) => x === v ? { ...x, note: "Rolled back" } : x));
                            pushToast({
                              title: `Rolled back to ${v.version}`,
                              variant: "success",
                            });
                          }}
                        >
                          Rollback
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            openModal("compare-output", {
                              a: `Output from ${v.version}…`,
                              b: output || "Current preview…",
                            })
                          }
                        >
                          Compare
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function Section({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="text-[11.5px] uppercase tracking-wider text-mute">{title}</div>
        {right}
      </div>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-1 text-[11.5px] text-soft">{label}</div>
      {children}
    </label>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-2.5 font-medium text-[11.5px] tracking-tight">{children}</th>;
}

