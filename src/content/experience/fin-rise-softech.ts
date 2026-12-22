import type { ExperienceEntry } from '../../types';

const role: ExperienceEntry = {
  title: "Backend Software Developer",
  company: "Fin Rise Softech",
  location: "Mumbai, India",
  startDate: "Nov 2022",
  endDate: "Nov 2023",
  summary: "I worked on the real-time risk management system for a derivatives trading desk, running at the National Stock Exchange of India's co-location facility.",
  responsibilities: [
    "Rebuilt a monolithic risk system into six independent Python microservices (market data ingestion, trade transfer, net position and mark-to-market, spread risk, alerting, and batch end-of-day settlement). The new system processed over 12,000 market updates per second for 700 active client books daily, with fewer outages and lower latency.",
    "Deployed on bare-metal Linux at the NSE co-location facility, with portfolio state synced to AWS RDS PostgreSQL (Multi-AZ) at 99.95% uptime. Live dashboard latency dropped 45%.",
    "An event-driven messaging layer combining ZeroMQ pub/sub for high-frequency tick fan-out, PostgreSQL LISTEN/NOTIFY for durable trade and strategy events, and SysV message queues for async alerting, feeding a WebSocket layer for the live risk dashboard.",
    "A MySQL to PostgreSQL migration of the primary datastore, with a cross-database reconciliation tool that cut manual checks and data errors by about 95%.",
    "Performance-critical calculation paths rewritten as Python with embedded C extensions, including real-time Greeks for options and equity risk.",
    "A real-time P&L and mark-to-market engine (net position, realized and unrealized P&L, SPAN margin) that updates on every tick, and a spread-level risk engine that computes residual multi-leg exposure from the live spreadbook.",
  ],
  stack: ["Python", "C", "ZeroMQ", "PostgreSQL", "MySQL", "AWS RDS", "WebSockets", "Linux"],
};

export default role;
