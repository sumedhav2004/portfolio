export interface SkillEntry {
  name: string;
  level?: "core" | "working" | "exploring";
  context?: string; // how/where you use it
}

export interface ElaborateSkillCard {
  id: string;
  heading: string;
  subtitle: string;
  description: string;
  featured: string[]; // concise tags shown immediately on the card face
  skills: SkillEntry[]; // detailed breakdown for expanded / inspect mode
  highlights: string[]; // short proof-of-work / architectural takeaways
}

export const skills: ElaborateSkillCard[] = [
  {
    id: "development",
    heading: "Development",
    subtitle: "Full-Stack Engineering & Interactive UI",
    description:
      "Building end-to-end web applications, scalable APIs, predictable client state, and fluid 2D motion experiences.",
    featured: ["TypeScript", "React", "Next.js", "Node.js", "GSAP"],
    skills: [
      { name: "JavaScript", level: "core", context: "Client & server application logic" },
      { name: "TypeScript", level: "core", context: "Type-safe frontends, APIs, and state models" },
      { name: "React", level: "core", context: "Component architecture & interactive interfaces" },
      { name: "Next.js", level: "core", context: "App Router, SSR/ISR, and full-stack web apps" },
      { name: "Node.js", level: "core", context: "Backend services, REST/event APIs, and tooling" },
      { name: "GSAP", level: "core", context: "Timelines, scroll/scene choreography, and 2D motion" },
      { name: "Redux", level: "working", context: "Structured global state & predictable transitions" },
      { name: "Zustand", level: "core", context: "Lightweight, fast reactive UI & scene state" },
      { name: "Python", level: "working", context: "Scripting, backend utilities, and AI workflows" },
      { name: "C++", level: "working", context: "Performance-critical logic & algorithmic problem solving" },
      { name: "Git / GitHub", level: "core", context: "Version control, branching workflows, and collaboration" },
    ],
    highlights: [
      "Combines responsive React/Next.js UIs with custom GSAP motion",
      "Multi-language versatility across JS/TS, Python, and C++",
    ],
  },
  {
    id: "cloud-distributed",
    heading: "Cloud & Distributed Systems",
    subtitle: "Scalability, Messaging & Infrastructure",
    description:
      "Designing resilient, decoupled systems using event streams, low-latency caching, containers, and cloud platforms.",
    featured: ["Docker", "Kubernetes", "Kafka", "Redis", "AWS", "Azure"],
    skills: [
      { name: "Docker", level: "core", context: "Containerized builds & reproducible environments" },
      { name: "Kubernetes", level: "working", context: "Container orchestration, scaling, and deployments" },
      { name: "Kafka", level: "working", context: "Asynchronous event streaming & decoupled pipelines" },
      { name: "Redis", level: "core", context: "Caching, session/ephemeral data, and fast lookups" },
      { name: "AWS", level: "working", context: "Cloud compute, storage, and managed services" },
      { name: "Azure", level: "working", context: "Cloud hosting, networking, and enterprise services" },
    ],
    highlights: [
      "Event-driven and cache-backed architecture patterns",
      "Containerized workflows ready for cloud orchestration",
    ],
  },
  {
    id: "core-cs-data",
    heading: "Core CS & Data Foundations",
    subtitle: "Algorithms, Object Design, Data & Networks",
    description:
      "Strong computer science fundamentals that keep complex codebases maintainable, efficient, and network-aware.",
    featured: ["DSA", "OOPs", "Databases", "Networking"],
    skills: [
      { name: "DSA", level: "core", context: "Time/space complexity, data structures, and problem solving" },
      { name: "OOPs", level: "core", context: "Modular abstractions, encapsulation, and clean architecture" },
      { name: "Databases", level: "core", context: "Schema design, indexing, querying, and data modeling" },
      { name: "Networking", level: "working", context: "HTTP/TCP fundamentals, latency, APIs, and traffic flow" },
    ],
    highlights: [
      "Focus on clean abstractions and data integrity before scaling",
      "Grounded in algorithmic efficiency and systems behavior",
    ],
  },
  {
    id: "ai-agentic",
    heading: "AI & Agentic Systems",
    subtitle: "LLM Tooling & Autonomous Workflows",
    description:
      "Integrating modern AI tools and multi-step agentic workflows to automate tasks and enhance interactive products.",
    featured: ["AI Tools", "Agentic AI"],
    skills: [
      { name: "AI Tools", level: "core", context: "Prompt/context workflows, developer acceleration, and app integration" },
      { name: "Agentic AI", level: "working", context: "Tool-using agents, multi-step reasoning, and task automation" },
    ],
    highlights: [
      "Practical application of AI tooling in real build pipelines",
      "Designing structured, tool-connected agent behaviors",
    ],
  },
];