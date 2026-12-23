import type { WritingEntry } from '../../types';

const post: WritingEntry = {
  title: "Building Signal Room at the Dell x NVIDIA AI Hackathon",
  date: "2026-10-07",
  excerpt: "When production breaks, an SRE shouldn't have to dig through logs to find out why. A small local model triages telemetry, a larger one finds the root cause, and the alert lands in Slack. Brainstorm to working build in under six hours.",
  href: "https://www.linkedin.com/posts/divijpawar_hackathon-ai-sre-activity-7513678271096745985-Ocu6",
  source: "LinkedIn",
  cover: "/projects/signal-room/architecture.jpg",
  coverAlt: "Signal Room architecture diagram: watcher services stream logs to a local telemetry server, a Guardian model triages them in 4-minute batches, an RCA agent finds the root cause, and the result goes to Slack.",
};

export default post;
