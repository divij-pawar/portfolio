import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 30,
  title: "Bulwark: Real-Time Crypto Risk Management Platform",
  shortTitle: "Bulwark",
  category: "Risk systems",
  description: "A crypto risk platform with a Go gRPC pre-trade gateway (10 µs median decision) and an event-sourced Kafka post-trade engine proven exactly-once by replay.",
  fullDescription: "Bulwark has two halves. The pre-trade gateway is a Go gRPC service that checks every order against limits, margin, and kill switches using in-memory state. The post-trade engine is event-sourced on Kafka: the read model and the consumer offset commit in one PostgreSQL transaction, so effects are exactly-once. It also has idempotent order retries, a transactional outbox, a dead-letter queue with redrive, and an automatic position-reduction (auto-deleverage) saga.",
  results: [
    "Pre-trade decisions in 10 microseconds at the median, 366,000 decisions per second in-process, and 3,000 orders per second sustained end to end with zero errors. These numbers come from a single development machine.",
    "Chaos-tested by killing an engine replica and a Kafka broker under load, then replaying the full history of 10,000 accounts and 396,000 fills: zero mismatches.",
    "Deploys on Kubernetes with KEDA autoscaling driven by Kafka consumer lag, and Terraform for EKS, MSK, RDS, and ElastiCache.",
    "Prometheus and Grafana dashboards, 12 alert rules with runbooks, and CI that runs end-to-end and chaos tests.",
  ],
  keyTakeaways: [
    "It takes the lessons from the Fin Rise trading system and rebuilds them on modern infrastructure, with correctness proven by replay instead of assumed.",
  ],
  stack: [
    "Go",
    "gRPC",
    "Kafka",
    "PostgreSQL",
    "Redis",
    "Kubernetes",
    "KEDA",
    "Terraform",
    "Prometheus",
    "Grafana",
  ],
  github: "https://github.com/divij-pawar/Bulwark",
};

export default project;
