import type { skillGroups } from "./portfolio";

export type SkillName = (typeof skillGroups)[number]["skills"][number];
export type SkillSymbol =
  "rpc" | "api" | "concurrency" | "microservices" | "architecture" | "oauth";
type SkillVisual = { color: string; url: string } & (
  { logo: string; symbol?: never } | { symbol: SkillSymbol; logo?: never }
);

export const skillVisuals = {
  Golang: { logo: "go", color: "#00ADD8", url: "https://go.dev/doc/" },
  Gin: { logo: "gin", color: "#008ECF", url: "https://gin-gonic.com/docs/" },
  gRPC: { symbol: "rpc", color: "#62B5AE", url: "https://grpc.io/docs/" },
  "REST APIs": {
    symbol: "api",
    color: "#A5BDD8",
    url: "https://developer.mozilla.org/en-US/docs/Glossary/REST",
  },
  Concurrency: {
    symbol: "concurrency",
    color: "#75C7D9",
    url: "https://go.dev/doc/effective_go#concurrency",
  },
  Redis: {
    logo: "redis",
    color: "#FF4438",
    url: "https://redis.io/docs/latest/",
  },
  "Apache Kafka": {
    logo: "apachekafka",
    color: "#E3E3E8",
    url: "https://kafka.apache.org/documentation/",
  },
  React: { logo: "react", color: "#61DAFB", url: "https://react.dev/learn" },
  TypeScript: {
    logo: "typescript",
    color: "#3178C6",
    url: "https://www.typescriptlang.org/docs/",
  },
  Axios: {
    logo: "axios",
    color: "#5A29E4",
    url: "https://axios-http.com/docs/intro",
  },
  "React Hook Form": {
    logo: "reacthookform",
    color: "#EC5990",
    url: "https://react-hook-form.com/get-started",
  },
  "Tailwind CSS": {
    logo: "tailwindcss",
    color: "#06B6D4",
    url: "https://tailwindcss.com/docs/",
  },
  PostgreSQL: {
    logo: "postgresql",
    color: "#4169E1",
    url: "https://www.postgresql.org/docs/",
  },
  MongoDB: {
    logo: "mongodb",
    color: "#47A248",
    url: "https://www.mongodb.com/docs/",
  },
  Microservices: {
    symbol: "microservices",
    color: "#C0B0EC",
    url: "https://martinfowler.com/articles/microservices.html",
  },
  "Clean Architecture": {
    symbol: "architecture",
    color: "#94C5BC",
    url: "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
  },
  JWT: {
    logo: "jsonwebtokens",
    color: "#E3E3E8",
    url: "https://jwt.io/introduction",
  },
  OAuth2: { symbol: "oauth", color: "#F1BB82", url: "https://oauth.net/2/" },
  Docker: { logo: "docker", color: "#2496ED", url: "https://docs.docker.com/" },
  Nginx: { logo: "nginx", color: "#009639", url: "https://nginx.org/en/docs/" },
  Git: { logo: "git", color: "#F05032", url: "https://git-scm.com/doc" },
  Linux: {
    logo: "linux",
    color: "#FCC624",
    url: "https://www.kernel.org/doc/html/latest/",
  },
} as const satisfies Record<SkillName, SkillVisual>;
