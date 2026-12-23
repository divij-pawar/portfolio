import type { SkillEntry } from '../../types';

const skillGroup: SkillEntry = {
  order: 50,
  category: "Cloud & DevOps",
  items: [
    "AWS (RDS, EKS, MSK, ElastiCache, ECS Fargate, ALB, CloudFront, S3)",
    "GCP Cloud Run",
    "Kubernetes",
    "KEDA",
    "Terraform",
    "Docker",
    "GitHub Actions",
    "Prometheus",
    "Grafana",
    "k6",
    "Neon Postgres",
  ],
  match: {
    "GCP Cloud Run": ["GCP", "Cloud Run"],
  },
};

export default skillGroup;
