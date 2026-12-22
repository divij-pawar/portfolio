import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 50,
  title: "Trump of the Day: AI News Archive",
  shortTitle: "Trump of the Day",
  category: "AI & search",
  thumbnail: "/totd.png",
  description: "A daily news archive with source-cited AI briefs, semantic search over pgvector, and a scale-to-zero API on Cloud Run.",
  fullDescription: "A Python pipeline on a GitHub Actions cron scrapes GDELT and Google News, dedupes and ranks stories, and writes a source-cited brief using OpenRouter or Claude. Voyage AI embeddings go into Neon Postgres with pgvector, which powers semantic search and related coverage. The API is Fastify on GCP Cloud Run, scale-to-zero at roughly $0 per month, with Redis caching and WebSocket live updates fanned out across instances through Redis pub/sub.",
  results: [
    "A k6 load test against a stubbed database measured 800 requests per second at 1.1 ms p95 for cached responses and held 2,000 concurrent WebSocket clients. The database is stubbed in that test.",
    "All database access sits behind the API, so no credentials ship to the browser.",
    "Terraform for both GCP and AWS (ECS Fargate, ALB, CloudFront, ElastiCache), with keyless deploys through Workload Identity Federation and AWS OIDC.",
  ],
  stack: [
    "React",
    "TypeScript",
    "Fastify",
    "Python",
    "Neon Postgres",
    "pgvector",
    "Redis",
    "GCP Cloud Run",
    "Terraform",
    "GitHub Actions",
  ],
  github: "https://github.com/divij-pawar/trump-of-the-day",
  links: [
    {
      label: "Original server repo",
      href: "https://github.com/divij-pawar/trump-of-the-day-server",
    },
  ],
};

export default project;
