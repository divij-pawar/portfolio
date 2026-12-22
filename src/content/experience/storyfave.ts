import type { ExperienceEntry } from '../../types';

const role: ExperienceEntry = {
  title: "Agentic AI Engineer (Contract)",
  company: "Storyfave",
  location: "Cambridge, MA",
  startDate: "Jun 2026",
  endDate: "Jul 2026",
  summary: "I designed and deployed a seven-agent system on the Hermes Agent framework (NousResearch) that took recurring competitor research, market intelligence, and software maintenance off the founders' plates.",
  responsibilities: [
    "Seven agents containerized with Docker: an orchestrator that delegates through a dependency-aware task board, research agents (web and X/Twitter), a writing agent, an image agent, a strategy agent, and an engineering agent. Together they deliver 32 research reports a week to the founders in Slack, running Claude and Gemini models.",
    "An MCP server for semantic memory search (Postgres with pgvector) over 1,000+ past research findings, plus existing MCP servers for the task board, AWS S3, and GitHub. Each agent gets only the servers its role needs, and typed tool calls traced end to end with LangSmith cut context tokens per turn by about 20%.",
    "Error triage for about 1,000 requests a day from 80 daily users. Failures are fingerprinted with a normalized MD5 hash so repeats merge into one ticket, which cut duplicate alerts by 92%. An engineering agent diagnoses new errors and opens GitHub issues with proposed fixes, cutting time to resolve from 90 minutes to under 15.",
    "Task state and session persistence in SQLite. Agents hand off work through a dependency-respecting task queue, and tasks from crashed agents are re-queued after a 4-hour timeout.",
    "A 35% cut in LLM cost per report by matching each agent to a model sized to its job (Claude Sonnet, Claude Haiku, Gemini Flash via OpenRouter).",
  ],
  stack: [
    "Python",
    "Hermes Agent",
    "MCP",
    "Postgres",
    "pgvector",
    "SQLite",
    "Slack",
    "Docker",
    "LangSmith",
    "OpenRouter",
  ],
};

export default role;
