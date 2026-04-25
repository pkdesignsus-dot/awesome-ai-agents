import type { PromptTemplate } from "../types";

export const promptTemplates: PromptTemplate[] = [
  {
    id: "pt_exec",
    name: "Executive Summary",
    category: "Communications",
    description: "Compress a long document into an executive summary.",
    version: "v3.2",
    variables: [
      { name: "document", type: "String", example: "Q2 board memo…" },
      { name: "audience", type: "String", example: "Executives" },
      { name: "max_words", type: "Number", example: "180" },
    ],
    systemInstructions:
      "You are a concise executive editor. Always produce factual, neutral summaries. Never invent numbers — quote directly from the source.",
    template:
      "Summarize the following document for a {{audience}} audience in under {{max_words}} words.\n\nDocument:\n{{document}}",
    examples: [
      {
        input: "{ document: 'Q2 board memo…', audience: 'Executives', max_words: 120 }",
        output:
          "Q2 revenue grew 18% YoY to $42M, driven by enterprise expansion. Net retention rose to 124%. Margin pressure from infra spend remains the top risk into Q3.",
      },
    ],
    defaultModel: "Claude Opus 4.7",
    defaultTemperature: 0.3,
    outputFormat: "Markdown",
    versions: [
      { version: "v3.2", author: "Emma Taylor", note: "Improved tone constraints", score: 92, publishedISO: new Date(Date.now() - 86400000 * 2).toISOString() },
      { version: "v3.1", author: "Emma Taylor", note: "Added word-count guard", score: 89, publishedISO: new Date(Date.now() - 86400000 * 9).toISOString() },
      { version: "v3.0", author: "Riley Chen", note: "Refactor system prompt", score: 86, publishedISO: new Date(Date.now() - 86400000 * 18).toISOString() },
    ],
  },
  {
    id: "pt_research",
    name: "Research Plan",
    category: "Research",
    description: "Generate a research plan with sources and milestones.",
    version: "v2.0",
    variables: [
      { name: "topic", type: "String", example: "AI hardware trends" },
      { name: "depth", type: "String", example: "deep" },
    ],
    systemInstructions:
      "You are a research strategist. Produce structured plans with citations and time estimates.",
    template:
      "Create a research plan on {{topic}} at {{depth}} depth. Output a numbered list with source ideas.",
    examples: [],
    defaultModel: "Claude Sonnet 4.6",
    defaultTemperature: 0.4,
    outputFormat: "Markdown",
    versions: [
      { version: "v2.0", author: "Riley Chen", note: "New structure", score: 88, publishedISO: new Date(Date.now() - 86400000 * 1).toISOString() },
      { version: "v1.5", author: "Riley Chen", note: "Improved citations", score: 84, publishedISO: new Date(Date.now() - 86400000 * 11).toISOString() },
    ],
  },
  {
    id: "pt_sql",
    name: "SQL Analyst",
    category: "Analytics",
    description: "Translate questions to safe, parameterized SQL.",
    version: "v4.1",
    variables: [
      { name: "question", type: "String", example: "Top 10 customers by ARR" },
      { name: "schema", type: "String", example: "public.customers, public.orders" },
    ],
    systemInstructions:
      "You only write read-only SQL. Use named parameters. Never DROP, DELETE, UPDATE, or ALTER.",
    template:
      "Question: {{question}}\nSchema: {{schema}}\nReturn JSON: {sql, explanation}",
    examples: [],
    defaultModel: "Claude Sonnet 4.6",
    defaultTemperature: 0.1,
    outputFormat: "JSON",
    versions: [
      { version: "v4.1", author: "Jordan Park", note: "Stricter guardrails", score: 95, publishedISO: new Date(Date.now() - 86400000 * 0.5).toISOString() },
      { version: "v4.0", author: "Jordan Park", note: "JSON output", score: 91, publishedISO: new Date(Date.now() - 86400000 * 4).toISOString() },
    ],
  },
  {
    id: "pt_reply",
    name: "Customer Reply",
    category: "Support",
    description: "Draft empathetic, on-brand customer replies.",
    version: "v1.4",
    variables: [
      { name: "ticket", type: "String", example: "Ticket #4421…" },
      { name: "tone", type: "String", example: "warm" },
    ],
    systemInstructions: "You are a senior support specialist. Be warm, specific, and practical.",
    template: "Draft a reply to: {{ticket}}\nTone: {{tone}}",
    examples: [],
    defaultModel: "Claude Haiku 4.5",
    defaultTemperature: 0.6,
    outputFormat: "Markdown",
    versions: [
      { version: "v1.4", author: "Riley Chen", note: "Added empathy patterns", score: 87, publishedISO: new Date(Date.now() - 86400000 * 3).toISOString() },
    ],
  },
  {
    id: "pt_qa",
    name: "QA Evaluator",
    category: "Quality",
    description: "Evaluate outputs against rubric: factuality, tone, completeness.",
    version: "v2.3",
    variables: [
      { name: "output", type: "String", example: "Generated text…" },
      { name: "rubric", type: "String", example: "factuality, tone, completeness" },
    ],
    systemInstructions: "You are a strict but fair evaluator. Always return scores and rationale.",
    template:
      "Evaluate the output below against rubric: {{rubric}}.\nOutput:\n{{output}}\nReturn JSON.",
    examples: [],
    defaultModel: "Claude Sonnet 4.6",
    defaultTemperature: 0.2,
    outputFormat: "JSON",
    versions: [
      { version: "v2.3", author: "Priya Shah", note: "Added rationale", score: 90, publishedISO: new Date(Date.now() - 86400000 * 6).toISOString() },
    ],
  },
];
