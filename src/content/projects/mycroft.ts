import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 10,
  title: "Mycroft Accountability Layer: Verifying AI Agent Output",
  shortTitle: "Mycroft accountability",
  category: "Agent reliability",
  description: "A verification layer that wraps LLM agents in a strict output contract, checks two agents' figures against SEC filings, and stops at a human decision gate when they disagree.",
  fullDescription: "LLM agents fail quietly: a malformed answer, an invented figure, two agents that disagree and nobody notices. This layer wraps agents in a strict output contract that retries or halts, runs two agents on the same SEC filings and compares their figures one by one, and stops at a human decision gate when they disagree, keeping an append-only record of every attempt and decision. It is the verification layer for the open-source Mycroft platform and the core of my work at Humanitarians.ai.",
  results: [
    "A retry-then-halt loop around every agent attempt: a failed answer gets one corrective directive, and a run that still fails halts instead of passing bad output on. Every attempt is kept.",
    "Two agents on different models and lenses read the same EDGAR XBRL facts. Each figure is marked MATCH, MISMATCH, ONE_SIDED or UNCORROBORATED, and accounting checks (balance sheet balances, basic EPS at or above diluted EPS) test the filing itself.",
    "A disputed figure, a failed hard check or differing grades opens a decision gate. A decision needs a named reviewer and at least 20 characters of reasoning, and is appended to a table SQLite refuses to update or delete.",
    "Investor-scope reads withhold disputed values until a person decides, and every figure can be shown inside the filing through its inline-XBRL tag.",
    "The code is layered with a one-way dependency rule, enforced by a test that parses every import and fails naming the file and line.",
    "Limits stated up front: it is a research prototype for localhost only, it detects numeric disagreement rather than reasoning errors, and a person decides which agent is right.",
  ],
  stack: [
    "Python",
    "FastAPI",
    "LangChain",
    "React",
    "SQLite",
    "SEC EDGAR / XBRL",
    "Ollama",
    "Gemini",
    "Tavily",
  ],
  github: "https://github.com/divij-pawar/mycroft-accountability",
  links: [
    {
      label: "Reference docs",
      href: "https://divij-pawar.github.io/mycroft-accountability/",
    },
    {
      label: "Mycroft",
      href: "https://github.com/nikbearbrown/mycroft",
    },
  ],
};

export default project;
