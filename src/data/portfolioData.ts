import { Project, Experience, Education, Skill, ArchiveItem } from '../types';

export const personalInfo = {
  name: "Divij Pawar",
  title: "Agentic AI & Backend Engineer",
  tagline: "I build the harness around the model: evaluation, tracing, and human review for AI agents, backed by a trading risk-systems background.",
  photo: "/dp-640.jpg",
  email: "workdivij@gmail.com",
  linkedin: "https://www.linkedin.com/in/divijpawar/",
  github: "https://github.com/divij-pawar/",
  substack: "https://divijpawar.substack.com",
  location: "Boston, MA",
  // Point this at whichever file is in public/. A .pdf opens in the browser;
  // anything else (.docx) downloads instead, see src/lib/resume.ts.
  resumeUrl: "/Resume.pdf",
};

export const education: Education[] = [
  {
    id: "edu1",
    degree: "MS Computer Science",
    institution: "University of Massachusetts Lowell",
    location: "Lowell, MA",
    graduationDate: "Dec 2025",
    courses: [
      "Operating Systems (COMP 3080)",
      "Human-Robot Interaction",
    ],
  },
  {
    id: "edu2",
    degree: "BE Electronics & Telecommunication",
    institution: "Mumbai University",
    location: "Mumbai, India",
    graduationDate: "May 2021",
    courses: [
      "Microprocessors",
      "TCP/IP",
      "Java & Object-Oriented Programming",
    ],
  },
];

export const certificates: string[] = ["CS50 (2021)"];

export const experience: Experience[] = [
  {
    id: "exp1",
    title: "AI Engineer",
    company: "Humanitarians.ai",
    location: "Boston, MA",
    startDate: "May 2026",
    endDate: "Present",
    summary:
      "I build and test the multi-agent financial intelligence platform behind investor-facing analysis, with a focus on making agent output trustworthy before a human or an investor sees it.",
    responsibilities: [
      "A 26-route FastAPI service that orchestrates several LLM providers (Gemini, Llama, Qwen) through LangChain, with 471 automated unit tests so the full system can be tested without calling a live model.",
      "A two-stage, provider-agnostic LLM output validator that cross-validates agent outputs against each other. Redesigning the extraction step fixed an 80% structured-output (JSON) failure rate, and 8 financial formula checks catch calculation errors before human review.",
      "A human-in-the-loop gate that withholds disputed AI-generated figures and grades from investor-facing readers until a named reviewer signs off, plus a replay check that re-runs a stored subject to confirm the model gives the same answer again.",
      "A live tracing system that records every model call, tool call, and search in the order it happened. The review UI is React and TypeScript with 107 frontend automated tests, and it streams in real time across multiple concurrent agents.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "Claude Code", "React", "TypeScript"],
    links: [
      { label: "Mycroft accountability layer", href: "https://github.com/divij-pawar/mycroft-accountability" },
    ],
  },
  {
    id: "exp2",
    title: "Agentic AI Engineer (Contract)",
    company: "Storyfave",
    location: "Cambridge, MA",
    startDate: "Jun 2026",
    endDate: "Jul 2026",
    summary:
      "I designed and deployed a seven-agent system on the Hermes Agent framework (NousResearch) that took recurring competitor research, market intelligence, and software maintenance off the founders' plates.",
    responsibilities: [
      "Seven agents containerized with Docker: an orchestrator that delegates through a dependency-aware task board, research agents (web and X/Twitter), a writing agent, an image agent, a strategy agent, and an engineering agent. Together they deliver 32 research reports a week to the founders in Slack, running Claude and Gemini models.",
      "An MCP server for semantic memory search (Postgres with pgvector) over 1,000+ past research findings, plus existing MCP servers for the task board, AWS S3, and GitHub. Each agent gets only the servers its role needs, and typed tool calls traced end to end with LangSmith cut context tokens per turn by about 20%.",
      "Error triage for about 1,000 requests a day from 80 daily users. Failures are fingerprinted with a normalized MD5 hash so repeats merge into one ticket, which cut duplicate alerts by 92%. An engineering agent diagnoses new errors and opens GitHub issues with proposed fixes, cutting time to resolve from 90 minutes to under 15.",
      "Task state and session persistence in SQLite. Agents hand off work through a dependency-respecting task queue, and tasks from crashed agents are re-queued after a 4-hour timeout.",
      "A 35% cut in LLM cost per report by matching each agent to a model sized to its job (Claude Sonnet, Claude Haiku, Gemini Flash via OpenRouter).",
    ],
    stack: ["Python", "Hermes Agent", "MCP", "Postgres", "pgvector", "SQLite", "Slack", "Docker", "LangSmith", "OpenRouter"],
  },
  {
    id: "exp3",
    title: "Software Developer / Automation Analyst",
    company: "UMass Lowell, Registrar's Office",
    location: "Lowell, MA",
    startDate: "Mar 2024",
    endDate: "Dec 2025",
    summary:
      "I built integrations, automations, and dashboards for the registrar's office while completing my Master's.",
    responsibilities: [
      "An integration between the Admissions office's Slate system and the Oracle PeopleSoft Student Information System through Boomi. It routes about 50,000 incoming admitted-student documents a year to the departments that need them, with FERPA-compliant access control.",
      "Python scripts for a 200,000+ record migration between PeopleSoft and Softdocs, including data cleaning, normalization, and OCR of typewritten transcripts dating to the early 1900s.",
      "A weekly cleanup and update job for student records that replaced a 2-hour manual process with one that runs in under 10 minutes.",
      "A Jira setup that serves as the registrar's central ticket intake: 50 staff across several teams submit dashboard, spreadsheet, Salesforce, and automation requests to a four-person dev team.",
      "Interactive dashboards in Oracle Analytics, including a classroom-utilization heatmap that helped the scheduling team allocate room sizes and spot underused rooms.",
      "A Python and QR-code attendance system for commencement that gave the registrar attendance data by department and degree level for seating and regalia forecasting.",
    ],
    stack: ["Python", "Oracle PeopleSoft", "Boomi", "Softdocs", "Salesforce", "Oracle Analytics", "Jira"],
  },
  {
    id: "exp4",
    title: "Backend Software Developer",
    company: "Fin Rise Softech",
    location: "Mumbai, India",
    startDate: "Nov 2022",
    endDate: "Nov 2023",
    summary:
      "I worked on the real-time risk management system for a derivatives trading desk, running at the National Stock Exchange of India's co-location facility.",
    responsibilities: [
      "Rebuilt a monolithic risk system into six independent Python microservices (market data ingestion, trade transfer, net position and mark-to-market, spread risk, alerting, and batch end-of-day settlement). The new system processed over 12,000 market updates per second for 700 active client books daily, with fewer outages and lower latency.",
      "Deployed on bare-metal Linux at the NSE co-location facility, with portfolio state synced to AWS RDS PostgreSQL (Multi-AZ) at 99.95% uptime. Live dashboard latency dropped 45%.",
      "An event-driven messaging layer combining ZeroMQ pub/sub for high-frequency tick fan-out, PostgreSQL LISTEN/NOTIFY for durable trade and strategy events, and SysV message queues for async alerting, feeding a WebSocket layer for the live risk dashboard.",
      "A MySQL to PostgreSQL migration of the primary datastore, with a cross-database reconciliation tool that cut manual checks and data errors by about 95%.",
      "Performance-critical calculation paths rewritten as Python with embedded C extensions, including real-time Greeks for options and equity risk.",
      "A real-time P&L and mark-to-market engine (net position, realized and unrealized P&L, SPAN margin) that updates on every tick, and a spread-level risk engine that computes residual multi-leg exposure from the live spreadbook.",
    ],
    stack: ["Python", "C", "ZeroMQ", "PostgreSQL", "MySQL", "AWS RDS", "WebSockets", "Linux"],
  },
];

export const skills: Skill[] = [
  {
    category: "Languages",
    items: ["Python", "Go", "Java", "TypeScript", "JavaScript (Node.js)", "SQL (PostgreSQL, MySQL)", "C", "C++", "Kotlin"],
  },
  {
    category: "AI & LLM systems",
    items: ["LangChain", "LangSmith", "MCP", "RAG", "pgvector", "Chroma", "Voyage AI embeddings", "Whoosh", "Claude / Gemini / Llama / Qwen", "OpenRouter", "Ollama", "Hermes Agent", "Multi-agent orchestration", "PyTorch", "Hugging Face Transformers", "PEFT / LoRA", "scikit-learn"],
  },
  {
    category: "Backend & systems",
    items: ["FastAPI", "Fastify", "Flask", "Spring Boot", "Node.js", "gRPC", "Kafka", "Redis", "SQLite", "REST APIs", "Event-driven microservices", "ZeroMQ", "LISTEN/NOTIFY", "SysV message queues", "WebSockets"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Streamlit"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (RDS, EKS, MSK, ElastiCache, ECS Fargate, ALB, CloudFront, S3)", "GCP Cloud Run", "Kubernetes", "KEDA", "Terraform", "Docker", "GitHub Actions", "Prometheus", "Grafana", "k6", "Neon Postgres"],
  },
  {
    category: "Enterprise & data",
    items: ["PeopleSoft", "Boomi", "Softdocs", "Salesforce", "Oracle Analytics", "Jira", "FERPA-compliant access control", "OCR", "Data migration & reconciliation", "ETL", "Real-time risk engines (P&L, SPAN margin, Greeks)"],
  },
];

export const projects: Project[] = [
  {
    id: "mycroft",
    title: "Mycroft Accountability Layer: Verifying AI Agent Output",
    shortTitle: "Mycroft accountability",
    category: "Agent reliability",
    description:
      "A verification layer that wraps LLM agents in a strict output contract, checks two agents' figures against SEC filings, and stops at a human decision gate when they disagree.",
    fullDescription:
      "LLM agents fail quietly: a malformed answer, an invented figure, two agents that disagree and nobody notices. This layer wraps agents in a strict output contract that retries or halts, runs two agents on the same SEC filings and compares their figures one by one, and stops at a human decision gate when they disagree, keeping an append-only record of every attempt and decision. It is the verification layer for the open-source Mycroft platform and the core of my work at Humanitarians.ai.",
    results: [
      "A retry-then-halt loop around every agent attempt: a failed answer gets one corrective directive, and a run that still fails halts instead of passing bad output on. Every attempt is kept.",
      "Two agents on different models and lenses read the same EDGAR XBRL facts. Each figure is marked MATCH, MISMATCH, ONE_SIDED or UNCORROBORATED, and accounting checks (balance sheet balances, basic EPS at or above diluted EPS) test the filing itself.",
      "A disputed figure, a failed hard check or differing grades opens a decision gate. A decision needs a named reviewer and at least 20 characters of reasoning, and is appended to a table SQLite refuses to update or delete.",
      "Investor-scope reads withhold disputed values until a person decides, and every figure can be shown inside the filing through its inline-XBRL tag.",
      "The code is layered with a one-way dependency rule, enforced by a test that parses every import and fails naming the file and line.",
      "Limits stated up front: it is a research prototype for localhost only, it detects numeric disagreement rather than reasoning errors, and a person decides which agent is right.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "React", "SQLite", "SEC EDGAR / XBRL", "Ollama", "Gemini", "Tavily"],
    github: "https://github.com/divij-pawar/mycroft-accountability",
    links: [
      { label: "Reference docs", href: "https://divij-pawar.github.io/mycroft-accountability/" },
      { label: "Mycroft", href: "https://github.com/nikbearbrown/mycroft" },
    ],
  },
  {
    id: "signal-room",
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
    description:
      "A two-tier local LLM agent that triages telemetry in 4-minute batches, escalates real problems to a larger model for root-cause analysis, and posts the result to Slack.",
    fullDescription:
      "Built at the Boston Dell Technologies x NVIDIA BuilderBase AI Hackathon on Oct 3, 2026, with Advait Wakulkar and Derek King, going from brainstorm to a working build in under six hours. When production breaks, an SRE shouldn't have to dig through logs to find out why. Always-on watchers on each server stream logs to a local OpenTelemetry server. A small model (Qwen3 8B) scans them in 4-minute batches and escalates real problems to a larger one (Qwen3.8 27B), which finds the root cause and alerts the team in Slack. The hackathon build ran local-first on a Dell Pro Max with GB10, with Ollama for inference and Maple plus OpenTelemetry for telemetry and no cloud LLM calls, so logs stay inside the network. After the hackathon I took the project over, and I'm rebuilding it evaluation-first in the repo.",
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
    stack: ["Python", "OpenTelemetry", "Qwen3", "Drain3", "Postgres", "OpenRouter", "React", "Vite", "shadcn/ui", "Slack"],
    github: "https://github.com/divij-pawar/Signal-room",
    links: [
      { label: "LinkedIn post", href: "https://lnkd.in/p/exB2z998" },
    ],
  },
  {
    id: "proj1",
    title: "Bulwark: Real-Time Crypto Risk Management Platform",
    shortTitle: "Bulwark",
    category: "Risk systems",
    description:
      "A crypto risk platform with a Go gRPC pre-trade gateway (10 µs median decision) and an event-sourced Kafka post-trade engine proven exactly-once by replay.",
    fullDescription:
      "Bulwark has two halves. The pre-trade gateway is a Go gRPC service that checks every order against limits, margin, and kill switches using in-memory state. The post-trade engine is event-sourced on Kafka: the read model and the consumer offset commit in one PostgreSQL transaction, so effects are exactly-once. It also has idempotent order retries, a transactional outbox, a dead-letter queue with redrive, and an automatic position-reduction (auto-deleverage) saga.",
    results: [
      "Pre-trade decisions in 10 microseconds at the median, 366,000 decisions per second in-process, and 3,000 orders per second sustained end to end with zero errors. These numbers come from a single development machine.",
      "Chaos-tested by killing an engine replica and a Kafka broker under load, then replaying the full history of 10,000 accounts and 396,000 fills: zero mismatches.",
      "Deploys on Kubernetes with KEDA autoscaling driven by Kafka consumer lag, and Terraform for EKS, MSK, RDS, and ElastiCache.",
      "Prometheus and Grafana dashboards, 12 alert rules with runbooks, and CI that runs end-to-end and chaos tests.",
    ],
    keyTakeaways: [
      "It takes the lessons from the Fin Rise trading system and rebuilds them on modern infrastructure, with correctness proven by replay instead of assumed.",
    ],
    stack: ["Go", "gRPC", "Kafka", "PostgreSQL", "Redis", "Kubernetes", "KEDA", "Terraform", "Prometheus", "Grafana"],
    github: "https://github.com/divij-pawar/Bulwark",
  },
  {
    id: "nanda-price-clocks",
    title: "Dutch and Rising-Price Clocks for NANDA Town",
    shortTitle: "NANDA price clocks",
    category: "Protocols",
    description:
      "Two negotiation protocols, dutch.v1 and rising.v1, that settle what a buyer pays when a \"yes\" arrives after the posted price has already changed.",
    fullDescription:
      "My submission to the Hexaware x Project NANDA Fellowship Technical Challenge (Lab track, negotiation layer). Until now, agents in NANDA Town could only agree a price by haggling. This adds a seller-posted price that changes by a fixed step every tick, plus four scenarios, without changing anything that already exists. The question it tests: a buyer says yes to a price, but the message arrives late and the price has moved. Which price does the buyer pay? The pull request is open and in review.",
    results: [
      "Falling clock (dutch.v1): the sale happens at the price the buyer accepted, even if the message is late, as in Dutch flower auctions. It is safe because on a falling clock any earlier price is higher than today's.",
      "Rising clock (rising.v1): an earlier price is now a bargain, so the price the buyer named is treated as a maximum. The sale happens at today's price if that is within it, and is refused with nothing charged if not, like a limit order.",
      "In both, the buyer never pays more than agreed and the seller never sells below its current price. A made-up price is refused, and a repeated yes sells the item once.",
      "Each rule ships with a deliberately wrong twin that differs in one function. The wrong falling-price rule sold at 1600 when the buyer agreed to 1800, and the town's existing money check still passed, because the books balance either way. Only the new price checks catch it.",
      "The existing delay fault holds a yes for one second, which is four price changes, so no new fault code was needed.",
    ],
    stack: ["Protocol design", "Fault injection", "Scenario testing"],
    github: "https://github.com/projnanda/nandatown/pull/306",
    links: [
      { label: "NANDA gallery entry", href: "https://nandatown.projectnanda.org/prgallery/submissions/306" },
    ],
  },
  {
    id: "proj2",
    title: "Trump of the Day: AI News Archive",
    shortTitle: "Trump of the Day",
    category: "AI & search",
    thumbnail: "/totd.png",
    description:
      "A daily news archive with source-cited AI briefs, semantic search over pgvector, and a scale-to-zero API on Cloud Run.",
    fullDescription:
      "A Python pipeline on a GitHub Actions cron scrapes GDELT and Google News, dedupes and ranks stories, and writes a source-cited brief using OpenRouter or Claude. Voyage AI embeddings go into Neon Postgres with pgvector, which powers semantic search and related coverage. The API is Fastify on GCP Cloud Run, scale-to-zero at roughly $0 per month, with Redis caching and WebSocket live updates fanned out across instances through Redis pub/sub.",
    results: [
      "A k6 load test against a stubbed database measured 800 requests per second at 1.1 ms p95 for cached responses and held 2,000 concurrent WebSocket clients. The database is stubbed in that test.",
      "All database access sits behind the API, so no credentials ship to the browser.",
      "Terraform for both GCP and AWS (ECS Fargate, ALB, CloudFront, ElastiCache), with keyless deploys through Workload Identity Federation and AWS OIDC.",
    ],
    stack: ["React", "TypeScript", "Fastify", "Python", "Neon Postgres", "pgvector", "Redis", "GCP Cloud Run", "Terraform", "GitHub Actions"],
    github: "https://github.com/divij-pawar/trump-of-the-day",
    links: [
      { label: "Original server repo", href: "https://github.com/divij-pawar/trump-of-the-day-server" },
    ],
  },
  {
    id: "sift",
    title: "Sift: A Private Job-Search Workbench",
    shortTitle: "Sift",
    category: "Developer tools",
    description:
      "A local job-search workbench that collects postings, scores them against your own notes, and tailors a resume and cover letter per job with Claude Code, using only bullets you have verified.",
    fullDescription:
      "Sift collects job postings into a SQLite database on your own computer, scores each one against your career notes, and tailors a resume and cover letter per job. Everything it writes about you comes from files you provide, and it never invents experience. It runs entirely on localhost, with no server, no account and no telemetry.",
    results: [
      "Collects from jobright.ai (through your own logged-in session), LinkedIn public search pages used logged out, Greenhouse, Lever and Ashby boards, Hacker News \"Who is hiring\" threads, the YC directory, and any link you paste.",
      "Triage inbox with keyboard shortcuts, a skill-match score against your context, and filters for level, location, work model and sponsorship signals.",
      "Tailoring runs in steps: a gap critique, questions for you, a rewrite that only selects your own verified bullets, an automatic check against resume and cover-letter rules, then versioned documents and an ATS-friendly PDF.",
      "A kanban board and dashboard with follow-up reminders and a funnel chart, an optional read-only Gmail scan that sorts rejections and interview invites, and optional H-1B sponsorship ranking from DOL data.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "SQLite", "Claude Code"],
    github: "https://github.com/divij-pawar/Sift-agent",
  },
  {
    id: "yt-dl-agent",
    title: "yt-dl-agent: Spotify Links to a Local Music Library",
    shortTitle: "yt-dl-agent",
    category: "Developer tools",
    images: [
      "/projects/yt-dl-agent/request.png",
      "/projects/yt-dl-agent/preview.png",
      "/projects/yt-dl-agent/playlists.png",
    ],
    description:
      "Turns Spotify playlists, albums and artists, pasted as links or asked for in plain words, into a tagged 320 kbps MP3 library that stays in sync and can feed Plex.",
    fullDescription:
      "Paste a Spotify link or ask for what you want, such as \"Tame Impala discography\". A small local model (Ollama) understands the request and shows what it understood before anything is queued. Each song is found on YouTube and checked against Spotify's title, artist and duration, downloaded as a 320 kbps MP3 with tags and album art, and filed as Artist/Album/NN - Title.",
    results: [
      "Matching checks duration and avoids live, cover, remix and sped-up versions. A song with no confident match is reported rather than downloaded wrong.",
      "Playlists stay in sync: each gets an .m3u8 in Spotify's order, only new songs are fetched on a re-run, and nothing is downloaded twice, even across playlists and albums.",
      "Playlists can be created in Plex through its API with their Spotify covers as posters, and an import command identifies, retags and files songs you already own, with undo.",
      "A local web UI with previews, a live queue, run history and settings, plus a full command line. It needs no Spotify Premium.",
    ],
    stack: ["Python", "TypeScript", "Ollama", "FFmpeg", "Tavily", "Plex"],
    github: "https://github.com/divij-pawar/yt-dl-agent",
    links: [
      { label: "Discwoman app", href: "https://github.com/divij-pawar/discwoman" },
    ],
  },
  {
    id: "discwoman",
    title: "Discwoman: A Spotify-Style Android Music Player",
    shortTitle: "Discwoman",
    category: "Mobile",
    status: "in-progress",
    description:
      "An Android music player, \"Discman but woman coded\", that plays your phone's music and your own servers, with downloads, device-to-device handoff and visualizers.",
    fullDescription:
      "A Spotify-style, dark-only, local-first Android app written in Kotlin. Every screen reads from a local database, so nothing waits on the network to render. It plays music stored on the phone and connects to Plex, Jellyfin and Subsonic or Navidrome servers, and it is the companion app for yt-dl-agent.",
    results: [
      "Your Library holds only what you keep, as in Spotify: playlists, Liked Songs, saved albums, followed artists and downloads.",
      "Device handoff like Spotify Connect: with a yt-dl-agent account, phones and tablets signed in together show what the others are playing, and music can move between them with the same song, position and queue. Google Cast speakers work too.",
      "Five visualizers (Winamp-style bars, oscilloscope, mirror, radial and wave), an equalizer, crossfade, a sleep timer, and offline downloads that re-sync when the server's song info changes.",
      "Playlist ownership is explicit: yours, someone else's on the server (read-only), or synced from Spotify.",
    ],
    stack: ["Kotlin", "Android", "Room", "Plex", "Jellyfin", "Navidrome"],
    github: "https://github.com/divij-pawar/discwoman",
    links: [
      { label: "yt-dl-agent", href: "https://github.com/divij-pawar/yt-dl-agent" },
    ],
  },
  {
    id: "proj3",
    title: "Nutrition Analyzer: Food Label Classification",
    shortTitle: "Nutrition Analyzer",
    category: "Machine learning",
    description:
      "LoRA fine-tuned BERT that tags food products across 16 labels at 0.967 test macro-F1, plus a flan-t5 model that writes health descriptions.",
    fullDescription:
      "A 2025 UMass Lowell course project. I fine-tuned BERT-base with LoRA to classify food products against 16 tags (allergens, vegan, nutrient flags, unhealthy) across about 60,000 Open Food Facts products (48k train, 6k validation, 6k test). A second model, flan-t5-small, generates health descriptions from template-based targets.",
    results: [
      "Per-label thresholds tuned on the validation set reached 0.967 test macro-F1.",
      "The weakest labels were fish and shellfish (F1 around 0.83 to 0.86), mostly from false positives.",
      "The description model reached ROUGE-L 91.5 with 100% allergen-fact accuracy on 500 test items.",
    ],
    stack: ["PyTorch", "Hugging Face Transformers", "PEFT / LoRA", "scikit-learn", "Open Food Facts"],
    github: "https://github.com/divij-pawar/nutr-analysis",
  },
  {
    id: "proj4",
    title: "LangChain RAG: Document Search and Semantic Q&A",
    shortTitle: "LangChain RAG",
    category: "AI & search",
    description:
      "A retrieval-augmented generation pipeline over PDF and JSON documents with hybrid vector and keyword search.",
    fullDescription:
      "A retrieval-augmented generation pipeline over PDF and JSON documents. It combines Chroma vector embeddings with Whoosh keyword search for hybrid retrieval, exposes the pipeline through a FastAPI backend, and offers a Streamlit front end for question answering.",
    stack: ["Python", "LangChain", "Chroma", "Whoosh", "FastAPI", "Streamlit"],
    github: "https://github.com/divij-pawar/Laangchain-rag",
  },
];

const gh = (repo: string) => `https://github.com/divij-pawar/${repo}`;

export const archive: ArchiveItem[] = [
  { group: "AI & ML", name: "slice", blurb: "Cuts audio files into clips without splitting sentences, for speech data prep.", href: gh("slice") },
  { group: "AI & ML", name: "mrcnn-greeny", blurb: "Green-screen for video using a TensorFlow 2 Mask R-CNN with OpenCV.", href: gh("mrcnn-greeny") },
  { group: "AI & ML", name: "Skin-Lesion-Classification", blurb: "LeNet and ResNet classifiers on the HAM10000 skin lesion dataset.", href: gh("Skin-Lesion-Classification") },
  { group: "AI & ML", name: "Video-GAN", blurb: "Adapts GP-GAN from blending scenery to blending objects into video frames.", href: gh("Video-GAN") },
  { group: "AI & ML", name: "covid-causal-inference", blurb: "Backdoor adjustment for average treatment effect on COVID data, with NetworkX graphs.", href: gh("covid-causal-inference") },
  { group: "Trading & finance", name: "AlphaTrend Scanner", blurb: "Binance Futures AlphaTrend signals and DCA optimization, sent through a Telegram bot.", href: gh("AlphaTrend_Scanner") },
  { group: "Trading & finance", name: "algo-trader", blurb: "Backtesting and strategy framework with MongoDB, Docker, Yahoo Finance and Binance.", href: gh("algo-trader") },
  { group: "Trading & finance", name: "DB-check-utility", blurb: "A Click CLI that checks the health and integrity of risk-management databases.", href: gh("DB-check-utility") },
  { group: "Trading & finance", name: "Python-Queues", blurb: "Helper library over sysv-ipc for message queues between risk and trading processes.", href: gh("Python-Queues") },
  { group: "Systems & data", name: "sharedmem", blurb: "Cross-language IPC between a C++ and a Python process over Unix shared memory.", href: gh("sharedmem") },
  { group: "Systems & data", name: "os-comp3080", blurb: "Parallel and multithreaded programs (OpenMP, C++ threads) with concurrency benchmarks.", href: gh("os-comp3080") },
  { group: "Systems & data", name: "split-pdf", blurb: "Splits PDFs into chapters using table-of-contents extraction and regex title detection.", href: gh("split-pdf") },
  { group: "Web & utilities", name: "news-snippet-gen", blurb: "Next.js app that turns an article link into a shareable square image.", href: gh("news-snippet-gen") },
  { group: "Web & utilities", name: "switch", blurb: "A campus book marketplace on Flask and SQLite, served through NGINX and Gunicorn.", href: gh("switch") },
  { group: "Web & utilities", name: "Music-Move", blurb: "Imports Apple Music playlists into Spotify through the Spotify API.", href: gh("Music-Move") },
  { group: "Web & utilities", name: "st-basils-church", blurb: "Website for St. Basil's Church in Methuen, MA, built with Next.js.", href: gh("st-basils-church") },
];
