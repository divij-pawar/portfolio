import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 60,
  title: "Sift: A Private Job-Search Workbench",
  shortTitle: "Sift",
  category: "Developer tools",
  description: "A local job-search workbench that collects postings, scores them against your own notes, and tailors a resume and cover letter per job with Claude Code, using only bullets you have verified.",
  fullDescription: "Sift collects job postings into a SQLite database on your own computer, scores each one against your career notes, and tailors a resume and cover letter per job. Everything it writes about you comes from files you provide, and it never invents experience. It runs entirely on localhost, with no server, no account and no telemetry.",
  results: [
    "Collects from jobright.ai (through your own logged-in session), LinkedIn public search pages used logged out, Greenhouse, Lever and Ashby boards, Hacker News \"Who is hiring\" threads, the YC directory, and any link you paste.",
    "Triage inbox with keyboard shortcuts, a skill-match score against your context, and filters for level, location, work model and sponsorship signals.",
    "Tailoring runs in steps: a gap critique, questions for you, a rewrite that only selects your own verified bullets, an automatic check against resume and cover-letter rules, then versioned documents and an ATS-friendly PDF.",
    "A kanban board and dashboard with follow-up reminders and a funnel chart, an optional read-only Gmail scan that sorts rejections and interview invites, and optional H-1B sponsorship ranking from DOL data.",
  ],
  stack: ["Python", "FastAPI", "Next.js", "SQLite", "Claude Code"],
  github: "https://github.com/divij-pawar/Sift-agent",
};

export default project;
