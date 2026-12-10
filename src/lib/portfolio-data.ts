/**
 * Single source of truth for the portfolio's content.
 *
 * Every fact here is verified (2026-12-10) against Mohsen's LinkedIn and
 * GitHub. Do not add metrics, employers, demo links, or testimonials that
 * are not in this file — if it isn't verified, it doesn't go on the site.
 */

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full Stack Engineer",
    company: "Actionist",
    period: "Oct 2026 — Present",
    location: "Cayman Islands · Remote",
    current: true,
    summary:
      "Full-stack engineering on AI products, as part of the same product team as Action Model.",
    highlights: [
      "Sister company of Action Model — one product team, one codebase culture",
      "React, Next.js and TypeScript, working remotely in English with a UK / international team",
    ],
  },
  {
    role: "Full Stack Engineer",
    company: "Action Model",
    period: "Jul 2024 — Present",
    location: "Cayman Islands · Remote",
    current: true,
    summary:
      "Building the AI product's web experience — streaming agent interfaces, integrations, and the MCP catalog.",
    highlights: [
      "Platform grew from 100k to 500k+ users in ~5 months",
      "Connection flows for 80+ integrations (OAuth, API key, reconnect)",
      "MCP server catalog grew from 46 to 1,000+ entries, with a connection tester that prunes dead ones",
      "Tool-call, workflow, and async agent-state UIs across a large React / Next.js / TypeScript codebase",
    ],
  },
  {
    role: "Lead Frontend Developer",
    company: "casavi GmbH",
    period: "Aug 2022 — Jul 2024",
    location: "Germany · Remote",
    summary:
      "Led the frontend of an online webinar platform — real-time video, meetings, and a mobile-first UI.",
    highlights: [
      "Real-time video calls and meeting creation with Tailwind CSS and Shadcn UI",
      "SEO performance improved by 30% through maintainable, scalable TypeScript",
    ],
  },
  {
    role: "Frontend Developer",
    company: "each::labs",
    period: "Mar 2018 — Aug 2022",
    location: "Istanbul, Türkiye",
    summary:
      "Built responsive, cross-device websites in a microservices architecture and raised the team's code quality bar.",
    highlights: [
      "Responsive websites with HTML, CSS, and JavaScript",
      "Led code reviews, refactoring, and code-quality improvements",
    ],
  },
];

export interface FeaturedProject {
  /** GitHub repo slug, e.g. "mcp-server-toolkit" */
  repo: string;
  /** Short display title */
  title: string;
  /** One-line pitch */
  tagline: string;
  /** 1–2 sentence description */
  description: string;
  skills: string[];
  /** e.g. "23/23 tests" */
  tests: string;
  /** e.g. "CI green" */
  badge: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    repo: "mcp-server-toolkit",
    title: "MCP Server Toolkit",
    tagline: "Safe tools for AI agents.",
    description:
      "An MCP server that gives AI coding agents safe, typed access to tools — with validation, rate limits, and a test harness for every tool.",
    skills: ["TypeScript", "MCP", "Node.js", "Zod"],
    tests: "13/13 tests",
    badge: "CI green",
  },
  {
    repo: "multi-llm-cost-router",
    title: "Multi-LLM Cost Router",
    tagline: "Cheapest capable model, every prompt.",
    description:
      "Routes each prompt to the cheapest model that can handle it, with live cost tracking. The mock demo saves 95.99% versus always using the flagship model.",
    skills: ["TypeScript", "LLM", "Next.js", "Cost Optimization"],
    tests: "23/23 tests",
    badge: "CI green",
  },
  {
    repo: "streaming-agent-dashboard",
    title: "Streaming Agent Dashboard",
    tagline: "Watch agents think, live.",
    description:
      "A live dashboard for AI agent runs: streamed steps, tool calls, and token usage over server-sent events, with replayable run history.",
    skills: ["TypeScript", "Next.js", "SSE", "React"],
    tests: "13/13 tests",
    badge: "CI green",
  },
  {
    repo: "ai-workflow-builder",
    title: "AI Workflow Builder",
    tagline: "Drag, connect, run AI workflows.",
    description:
      "A visual builder for AI workflows in the browser: drag nodes, connect them, run the chain, and inspect each step's output.",
    skills: ["TypeScript", "React", "AI Workflow", "Node.js"],
    tests: "21/21 tests",
    badge: "CI green",
  },
  {
    repo: "rag-docs-chat",
    title: "RAG Docs Chat",
    tagline: "Ask your docs, get cited answers.",
    description:
      "Chat with a documentation set and get answers with clickable sources for every claim — retrieval, grounding, and citations included.",
    skills: ["TypeScript", "Next.js", "RAG", "Vector Search"],
    tests: "17/17 tests",
    badge: "CI green",
  },
  {
    repo: "realtime-voice-agent",
    title: "Realtime Voice Agent",
    tagline: "Talk to an AI agent out loud.",
    description:
      "A voice agent you can talk to in real time, with a live transcript, tool calls, and latency readouts as you speak.",
    skills: ["TypeScript", "WebRTC", "Next.js", "Voice AI"],
    tests: "17/17 tests",
    badge: "CI green",
  },
  {
    repo: "claude-codex-token-saver",
    title: "TokenSaver",
    tagline: "93–95% less AI tool output.",
    description:
      "An open-source MIT tool that shrinks AI coding-agent tool output by 93–95% on benchmark fixtures — same information, far fewer tokens.",
    skills: ["TypeScript", "Claude Code", "Codex", "MIT"],
    tests: "Benchmarked",
    badge: "Open source",
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: "8+ years", label: "experience" },
  { value: "500k+ users", label: "platform reach" },
  { value: "80+ integrations", label: "shipped" },
  { value: "1,000+ entries", label: "MCP catalog" },
  { value: "104/104 tests", label: "passing · CI green" },
  { value: "7 repos", label: "open source" },
];
