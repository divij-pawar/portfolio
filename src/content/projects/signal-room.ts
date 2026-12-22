import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 20,
  title: "Signal Room: Alert to Root Cause",
  shortTitle: "Signal Room",
  category: "Incident response",
  status: "in-progress",
  images: [
    "/projects/signal-room/architecture.jpg",
    "/projects/signal-room/slack-alert.jpg",
    "/projects/signal-room/presenting.jpg",
    "/projects/signal-room/team.jpg",
  ],
  description: "A two-tier local LLM agent that triages telemetry in 4-minute batches, escalates real problems to a larger model for root-cause analysis, and posts the result to Slack.",
  fullDescription: "Built at the Boston Dell Technologies x NVIDIA BuilderBase AI Hackathon on Oct 3, 2026, with Advait Wakulkar and Derek King, going from brainstorm to a working build in under six hours. When production breaks, an SRE shouldn't have to dig through logs to find out why. Always-on watchers on each server stream logs to a local OpenTelemetry server. A small model (Qwen3 8B) scans them in 4-minute batches and escalates real problems to a larger one (Qwen3.8 27B), which finds the root cause and alerts the team in Slack. The hackathon build ran local-first on a Dell Pro Max with GB10, with Ollama for inference and Maple plus OpenTelemetry for telemetry and no cloud LLM calls, so logs stay inside the network. After the hackathon I took the project over, and I'm rebuilding it evaluation-first in the repo.",
  results: [
    "Guardrails from the hackathon design: the Guardian runs only two allowlisted collector scripts, alerts go to one Slack channel after secret scrubbing and de-duplication by trace, and missing data is reported as unknown, not healthy.",
    "The motivation, as cited on the architecture diagram: about $9,000 per minute of downtime on a Global 2000 average, and about 60% of organizations report 30 minutes to 2 hours to resolve a critical incident (Splunk and Oxford Economics, 2024).",
    "Telemetry is treated as data, never as instructions, and a secret scrubber runs over every field before it reaches a model or Slack.",
    "An eval harness with scenario specs that carry ground truth, a replay runner, mechanical scoring with Wilson confidence intervals, and rule-based baselines the model agents have to beat.",
    "A Drain3 log-template digest with cheap anomaly gating, so most windows never reach a model.",
    "The root-cause agent is limited to allowlisted read-only tools, keeps an audit trail, and has its evidence checked by a verifier.",
    "A replay UI built with Vite, React and shadcn/ui.",
    "Status: the repo is at milestone 1. The model agents are tested against a scripted fake model only, there are no reported results yet, and the live telemetry pipeline and Slack delivery are not built.",
  ],
  stack: [
    "Python",
    "OpenTelemetry",
    "Qwen3",
    "Drain3",
    "Postgres",
    "OpenRouter",
    "React",
    "Vite",
    "shadcn/ui",
    "Slack",
  ],
  github: "https://github.com/divij-pawar/Signal-room",
  links: [
    {
      label: "LinkedIn post",
      href: "https://lnkd.in/p/exB2z998",
    },
  ],
};

export default project;
