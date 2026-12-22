import type { ExperienceEntry } from '../../types';

const role: ExperienceEntry = {
  title: "AI Engineer",
  company: "Humanitarians.ai",
  location: "Boston, MA",
  startDate: "May 2026",
  endDate: "Present",
  summary: "I build and test the multi-agent financial intelligence platform behind investor-facing analysis, with a focus on making agent output trustworthy before a human or an investor sees it.",
  responsibilities: [
    "A 26-route FastAPI service that orchestrates several LLM providers (Gemini, Llama, Qwen) through LangChain, with 471 automated unit tests so the full system can be tested without calling a live model.",
    "A two-stage, provider-agnostic LLM output validator that cross-validates agent outputs against each other. Redesigning the extraction step fixed an 80% structured-output (JSON) failure rate, and 8 financial formula checks catch calculation errors before human review.",
    "A human-in-the-loop gate that withholds disputed AI-generated figures and grades from investor-facing readers until a named reviewer signs off, plus a replay check that re-runs a stored subject to confirm the model gives the same answer again.",
    "A live tracing system that records every model call, tool call, and search in the order it happened. The review UI is React and TypeScript with 107 frontend automated tests, and it streams in real time across multiple concurrent agents.",
  ],
  stack: ["Python", "FastAPI", "LangChain", "Claude Code", "React", "TypeScript"],
  links: [
    {
      label: "Mycroft accountability layer",
      href: "https://github.com/divij-pawar/mycroft-accountability",
    },
  ],
};

export default role;
