const days = (n: number) => {
  const out: { day: string; date: string }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    out.push({
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      date: d.toISOString().slice(0, 10),
    });
  }
  return out;
};

const seeded = (i: number, base: number, jitter: number) =>
  +(base + Math.sin(i * 1.3) * jitter + (i % 3) * (jitter / 3)).toFixed(2);

export const spendOverTime = days(30).map((d, i) => ({
  ...d,
  spend: +Math.max(20, seeded(i, 280, 80)).toFixed(2),
  tokens: Math.round(Math.max(8000, seeded(i, 12_000, 3000) * 1000)),
}));

export const overviewSparks = {
  successRate: Array.from({ length: 24 }, (_, i) => ({
    x: i,
    y: +(0.97 + Math.sin(i * 0.4) * 0.02).toFixed(3),
  })),
  latency: Array.from({ length: 24 }, (_, i) => ({
    x: i,
    y: +(1.42 + Math.cos(i * 0.5) * 0.18).toFixed(2),
  })),
  tokens: Array.from({ length: 24 }, (_, i) => ({
    x: i,
    y: 12.8 + Math.sin(i * 0.3) * 1.2,
  })),
  spend: Array.from({ length: 24 }, (_, i) => ({
    x: i,
    y: 342 - i * 2 + Math.sin(i * 0.6) * 12,
  })),
};

export const modelMix = [
  { name: "Claude Opus 4.7", value: 4280, color: "#a78bfa" },
  { name: "Claude Sonnet 4.6", value: 3120, color: "#5b8cff" },
  { name: "Claude Haiku 4.5", value: 1840, color: "#22d3ee" },
  { name: "Embedding-3-large", value: 620, color: "#34d399" },
];

export const costByAgent = [
  { name: "Research Agent", cost: 1240, runs: 318 },
  { name: "Data Analyst", cost: 980, runs: 256 },
  { name: "Content Writer", cost: 840, runs: 412 },
  { name: "Security Agent", cost: 560, runs: 98 },
  { name: "Sales Copilot", cost: 510, runs: 521 },
  { name: "Ops Assistant", cost: 320, runs: 287 },
  { name: "QA Reviewer", cost: 280, runs: 145 },
  { name: "Automation Orchestrator", cost: 230, runs: 89 },
];

export const toolFrequency = [
  { tool: "search_documents", calls: 4180 },
  { tool: "fetch_market_data", calls: 2980 },
  { tool: "run_sql_query", calls: 2110 },
  { tool: "generate_report", calls: 1542 },
  { tool: "send_slack_message", calls: 1210 },
  { tool: "scan_repo", calls: 880 },
  { tool: "create_ticket", calls: 612 },
  { tool: "update_crm", calls: 543 },
];

export const successByWorkflow = [
  { name: "Research", success: 0.984 },
  { name: "Content", success: 0.972 },
  { name: "Analysis", success: 0.948 },
  { name: "Incident", success: 0.991 },
  { name: "Reports", success: 0.978 },
  { name: "Lead Enrich", success: 0.926 },
];

export const latencyDistribution = [
  { bucket: "<1s", count: 412 },
  { bucket: "1–2s", count: 824 },
  { bucket: "2–4s", count: 612 },
  { bucket: "4–8s", count: 296 },
  { bucket: "8–16s", count: 142 },
  { bucket: "16s+", count: 38 },
];

export const insights = [
  {
    id: "i1",
    title: "Reduce retries on Data Analyst",
    detail:
      "11% of analyst runs retry due to DB timeouts. Increase warehouse pool or add cache layer.",
    impact: "−$214/wk",
    targetPage: "agents",
  },
  {
    id: "i2",
    title: "Optimize model selection",
    detail:
      "63% of research runs use Opus. Switching summarization to Sonnet would save spend with minimal quality loss.",
    impact: "−$540/wk",
    targetPage: "prompts",
  },
  {
    id: "i3",
    title: "Improve prompt caching",
    detail: "Cache hit rate is 41%. Adding shared system prompts could lift to 70%.",
    impact: "−$310/wk",
    targetPage: "prompts",
  },
];
