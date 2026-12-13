export type EmblemKey = "visagio" | "ueg" | "google" | "neo4j" | "efset";

export type ProjectBannerKey =
  | "chess-multiplayer-api"
  | "bird-tracker-monorepo"
  | "java-framework-orm"
  | "java-multithread-chat-socket";

export type NavIconKey = "home" | "blog" | "projects" | "certifications";

export type SocialKey = "github" | "linkedin" | "email";

export interface WorkItem {
  company: string;
  href: string;
  emblem: EmblemKey;
  title: string;
  badges: readonly string[];
  location: string;
  period: string;
  bullets: readonly string[];
  defaultExpanded?: boolean;
}

export interface EducationItem {
  school: string;
  href: string;
  emblem: EmblemKey;
  degree: string;
  location: string;
  period: string;
}

export interface ProjectItem {
  title: string;
  href: string;
  dates: string;
  banner: ProjectBannerKey;
  description: string;
  technologies: readonly string[];
}

export interface SecurityLabItem {
  name: string;
  href: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  emblem: EmblemKey;
  verifyUrl: string;
  summary: string;
  labs?: readonly SecurityLabItem[];
}

export interface NavItem {
  href: string;
  icon: NavIconKey;
  label: string;
}

export interface SocialLink {
  key: SocialKey;
  name: string;
  url: string;
}

export interface HeroMeta {
  sectionIndex: string;
  workspacePath: string;
  locationShort: string;
  statusLabel: string;
  promptUser: string;
  promptBranch: string;
  promptPath: string;
  affiliation: string;
  handle: string;
  aboutPath: string;
}

export interface ResumeData {
  fullName: string;
  name: string;
  greeting: string;
  initials: string;
  avatarUrl: string;
  location: string;
  tagline: string;
  about: string;
  hero: HeroMeta;
  skills: readonly string[];
  work: readonly WorkItem[];
  education: readonly EducationItem[];
  projects: readonly ProjectItem[];
  certifications: readonly CertificationItem[];
  navbar: readonly NavItem[];
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    socials: readonly SocialLink[];
  };
}

export const DATA: ResumeData = {
  fullName: "Guilherme Eduardo de Deus Oliveira",
  name: "Guilherme Eduardo",
  greeting: "Hi, I'm Guilherme",
  initials: "GE",
  avatarUrl: "https://avatars.githubusercontent.com/u/172220963?v=4",
  location: "Anápolis, GO — Brazil",
  tagline:
    "Software Engineer · Backend, Architecture & System Design. Building reliable systems in Kotlin, Java, and TypeScript.",
  about:
    "Information Systems undergraduate at UEG and Software Engineering Intern at Visagio, designing and shipping backend and full-stack systems in Kotlin, Java, and TypeScript with a focus on software architecture, system design, and cloud delivery on Microsoft Azure & AWS. I sharpen algorithms daily in C++ (LeetCode / Codeforces) and bring a security-by-design mindset backed by the Google Cybersecurity Professional certificate.",
  hero: {
    sectionIndex: "01",
    workspacePath: "~/portfolio",
    locationShort: "Anápolis, BR",
    statusLabel: "open to swe",
    promptUser: "gui",
    promptBranch: "main",
    promptPath: "~/whoami",
    affiliation: "UEG · Visagio",
    handle: "@httpSnooow",
    aboutPath: "~/about.md",
  },
  skills: [
    "Kotlin",
    "Java",
    "TypeScript",
    "C++",
    "Python",
    "Spring Boot",
    "NestJS",
    "React",
    "PostgreSQL",
    "Neo4j",
    "Microsoft Azure",
    "AWS",
    "Docker",
    "CI/CD",
    "REST APIs",
    "WebSocket",
    "OpenAPI",
    "System Design",
    "SOLID & GoF",
    "Linux",
    "Git",
  ],
  work: [
    {
      company: "Visagio",
      href: "https://www.visagio.com",
      emblem: "visagio",
      title: "Software Engineering Intern",
      badges: ["Remote"],
      location: "Remote",
      period: "Mar 2026 – Present",
      defaultExpanded: true,
      bullets: [
        "Optimize critical database queries in Kotlin/Spring Boot, reducing execution time from 40s to under 1s (98%+ reduction) and table cache refreshes from 20 min to under 3 min (85%+ reduction) across client operational workflows.",
        "Ship 70+ full-stack features (Kotlin/Spring Boot + React/TypeScript) from spec to production, standardizing API contracts via OpenAPI Spec across frontend and backend teams and eliminating 40+ integration frictions.",
        "Configure and operate CI/CD pipelines for 5 production services on Microsoft Azure (App Service, Blob Storage) within a 7-engineer team, maintaining 100% availability across continuous releases over 6+ months.",
        "Accelerate end-to-end development with Spec-Driven Development (SDD), spanning client specification to production deployment and integrating AI tooling and Model Context Protocols (MCPs) to reduce setup and review time by 30%.",
      ],
    },
  ],
  education: [
    {
      school: "Universidade Estadual de Goiás (UEG)",
      href: "https://www.ueg.br",
      emblem: "ueg",
      degree: "B.S. in Information Systems · 6th Semester",
      location: "Anápolis, GO",
      period: "Expected Dec 2027",
    },
  ],
  projects: [
    {
      title: "Chess Multiplayer API",
      href: "https://github.com/httpSnooow/chess-multiplayer-api",
      dates: "Jun 2026",
      banner: "chess-multiplayer-api",
      description:
        "Real-time multiplayer chess backend (REST + STOMP/SockJS WebSocket) built with Kotlin & Spring Boot 3, featuring JWT access/refresh rotation, race-condition-safe async clock scheduling (@Scheduled), and non-blocking post-match tactical analysis via Groq (LLaMA 3.1).",
      technologies: [
        "Kotlin",
        "Spring Boot 3",
        "WebSocket",
        "PostgreSQL",
        "JWT",
        "Docker",
        "Groq AI",
      ],
    },
    {
      title: "Bird Tracker Monorepo",
      href: "https://github.com/httpSnooow/bird-tracker-monorepo",
      dates: "Jun 2026",
      banner: "bird-tracker-monorepo",
      description:
        "Full-stack TypeScript monorepo implementing Hexagonal Architecture (Ports & Adapters), tactical DDD, and standardized global error contracts across pnpm + Turborepo workspaces.",
      technologies: [
        "TypeScript",
        "NestJS",
        "Turborepo",
        "Hexagonal Architecture",
        "DDD",
        "pnpm",
      ],
    },
    {
      title: "Java Framework ORM (MOR)",
      href: "https://github.com/httpSnooow/java-framework-orm",
      dates: "Oct 2025",
      banner: "java-framework-orm",
      description:
        "Zero-dependency ORM engine built in pure Java over JDBC and PostgreSQL with XML mapping, ACID transactions, Identity Map, Dirty Checking, and GoF patterns (State, Command, Factory, Template Method, Unit of Work).",
      technologies: [
        "Java",
        "PostgreSQL",
        "JDBC",
        "XML",
        "GoF Patterns",
        "ACID",
      ],
    },
    {
      title: "Multithread TCP Chat",
      href: "https://github.com/httpSnooow/java-multithread-chat-socket",
      dates: "Feb 2026",
      banner: "java-multithread-chat-socket",
      description:
        "Concurrent client-server TCP chat application in Java built with ExecutorService thread pools and synchronized state management to prevent race conditions, supporting broadcast and private messaging.",
      technologies: [
        "Java",
        "TCP Sockets",
        "Concurrency",
        "ExecutorService",
        "Swing",
      ],
    },
  ],
  certifications: [
    {
      title: "Google Cybersecurity Professional Certificate",
      issuer: "Google · Coursera",
      date: "Jan 2026",
      emblem: "google",
      verifyUrl:
        "https://www.credly.com/badges/a1291134-149f-4dac-85de-cc1f1340d107/linked_in_profile",
      summary:
        "Practical security-by-design training covering Linux hardening, network forensics, vulnerability assessment (NIST SP 800-30), incident response, risk auditing, and Python automation.",
      labs: [
        {
          name: "python-automation",
          href: "https://github.com/httpSnooow/google-cybersecurity-python-automation",
          description:
            "File parsing, log analysis & access control automation in Python",
        },
        {
          name: "incident-handler-journal",
          href: "https://github.com/httpSnooow/google-cybersecurity-incident-handler-journal",
          description: "Incident documentation, timelines & response playbooks",
        },
        {
          name: "network-incident",
          href: "https://github.com/httpSnooow/google-cybersecurity-network-incident",
          description: "Network traffic analysis & incident investigation",
        },
        {
          name: "audit-task",
          href: "https://github.com/httpSnooow/google-cybersecurity-audit-task",
          description: "Security audit, risk assessment & compliance controls",
        },
        {
          name: "vulnerability-assessment",
          href: "https://github.com/httpSnooow/google-cybersecurity-vulnerability-assessment",
          description:
            "Vulnerability scanning, CVSS scoring & remediation report",
        },
        {
          name: "linux-permissions",
          href: "https://github.com/httpSnooow/google-cybersecurity-linux-permissions",
          description:
            "Linux hardening, file permissions & privilege management",
        },
        {
          name: "sql-filters",
          href: "https://github.com/httpSnooow/google-cybersecurity-sql-filters",
          description:
            "SQL queries for security investigations & log filtering",
        },
      ],
    },
    {
      title: "Neo4j Certified Professional",
      issuer: "Neo4j Graph Academy",
      date: "Dec 2025",
      emblem: "neo4j",
      verifyUrl:
        "https://graphacademy.neo4j.com/c/76ed26aa-1790-49dd-8a48-9c29e2690290/",
      summary:
        "Graph data modeling, Cypher query design, and graph database engineering.",
    },
    {
      title: "EF SET English Certificate — C1 Advanced",
      issuer: "EF Standard English Test",
      date: "Dec 2025",
      emblem: "efset",
      verifyUrl: "https://cert.efset.org/pt/V2kzaU",
      summary: "Verified C1 Advanced English proficiency.",
    },
  ],
  navbar: [
    { href: "#hero", icon: "home", label: "Home" },
    { href: "#/blog", icon: "blog", label: "Blog" },
    { href: "#projects", icon: "projects", label: "Projects" },
    {
      href: "#certifications",
      icon: "certifications",
      label: "Certifications",
    },
  ],
  contact: {
    email: "gededeus@gmail.com",
    linkedinUrl: "https://linkedin.com/in/gedo",
    githubUrl: "https://github.com/httpSnooow",
    socials: [
      { key: "github", name: "GitHub", url: "https://github.com/httpSnooow" },
      {
        key: "linkedin",
        name: "LinkedIn",
        url: "https://linkedin.com/in/gedo",
      },
      { key: "email", name: "Email", url: "mailto:gededeus@gmail.com" },
    ],
  },
};
