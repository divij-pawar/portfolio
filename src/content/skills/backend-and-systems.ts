import type { SkillEntry } from '../../types';

const skillGroup: SkillEntry = {
  order: 30,
  category: "Backend & systems",
  items: [
    "FastAPI",
    "Fastify",
    "Flask",
    "Spring Boot",
    "Node.js",
    "gRPC",
    "Kafka",
    "Redis",
    "SQLite",
    "REST APIs",
    "Event-driven microservices",
    "ZeroMQ",
    "LISTEN/NOTIFY",
    "SysV message queues",
    "WebSockets",
  ],
  match: {
    "REST APIs": ["REST"],
    "Event-driven microservices": ["event-driven", "microservices"],
    "WebSockets": ["WebSocket"],
  },
};

export default skillGroup;
