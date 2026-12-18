export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SoftwareApp {
  name: string;
  note: string;
  icon: string;
  url: string;
  fullBleed?: boolean;
}

export interface FavoriteGame {
  title: string;
  studio: string;
  image: string;
  alt: string;
}

export type TechStackCategory = "Languages" | "Backend" | "Interface" | "Infra";

export interface TechStackLayer {
  id: TechStackCategory;
  code: string;
  label: string;
}

export interface TechStackItem {
  name: string;
  category: TechStackCategory;
  color: string;
  role: string;
  projects?: readonly string[];
  connects: readonly string[];
}

export interface ProjectMediaConfig {
  title?: string;
  demo?: string;
  tech?: readonly string[];
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    contain?: boolean;
  };
}

export const portfolioData = {
  githubUsername: "7Eshaan",
  projectLimit: 4,
  seo: {
    title: "Eshaan Dogra — Agents & Infra",
    description:
      "Eshaan Dogra — Full Stack Developer personal portfolio featuring projects, experience, and contact details.",
  },
  navLinks: [
    { label: "ABOUT", href: "#about" },
    { label: "PROJECTS", href: "#projects" },
    { label: "OPEN SOURCE", href: "#open-source" },
    { label: "CONTACT", href: "#contact" },
  ] satisfies readonly NavLink[],
  socialLinks: [
    {
      label: "Twitter / X",
      href: "https://x.com/eshawwn",
    },
    {
      label: "Github",
      href: "https://github.com/7Eshaan",
    },
    {
      label: "Linkedin",
      href: "https://www.linkedin.com/in/eshaan-dogra",
    },
  ] satisfies readonly SocialLink[],
  hero: {
    greeting: "Sup 🤙",
    hiText: "Hi, I'm",
    name: "Eshaan Dogra",
    rolePrefix: "Building systems that matter",
    roleHighlight: "/ Agents & Infrastructure",
    photo: {
      src: "/pfp.jpg",
      alt: "Eshaan Dogra's profile picture",
      width: 340,
      height: 340,
    },
    banner: {
      src: "/hero-banner.jpg",
      alt: "Illuminated night cityscape skyline",
      width: 2000,
      height: 1500,
    },
    listening: {
      title: "Breathe",
      artist: "Yeat",
      album: "2093",
      cover: "/music/breathe.jpg",
      url: "https://open.spotify.com/track/5NAOhPAZ57eFAXr3qatS6i",
    },
    apps: [
      {
        name: "Helium",
        note: "Browser",
        icon: "/apps/helium.png",
        url: "https://helium.computer",
      },
      {
        name: "Brave",
        note: "Browser",
        icon: "/apps/brave.png",
        url: "https://brave.com",
      },
      {
        name: "Obsidian",
        note: "Notes",
        icon: "/apps/obsidian.png",
        url: "https://obsidian.md",
      },
      {
        name: "Ghostty",
        note: "Terminal",
        icon: "/apps/ghostty.png",
        url: "https://ghostty.org",
        fullBleed: true,
      },
      {
        name: "Vorssaint",
        note: "macOS Toolkit",
        icon: "/apps/vorssaint.png",
        url: "https://github.com/7Eshaan/vorssaint-utils",
        fullBleed: true,
      },
      {
        name: "LadyBird",
        note: "Browser",
        icon: "/apps/ladybird.svg",
        url: "https://ladybird.org",
      },
      {
        name: "T3 Code",
        note: "Control plane for AI agents",
        icon: "/apps/t3code.png",
        url: "https://github.com/pingdotgg/t3code",
      },
      {
        name: "DeepSeek Harness",
        note: "AI Agent Harness",
        icon: "/apps/deepseek-harness.png",
        url: "https://github.com/deepseek-ai/deepseek-harness",
      },
    ] satisfies readonly SoftwareApp[],
  },
  about: {
    label: "ABOUT",
    paragraphs: [
      "I build cool stuff that actually gets used. I’m a second-year B.Tech CSE student, currently deep into Go, AI agents, MCPs, and backend systems. I care about clean architecture and good design, and I like when both show up in the same project.",
      "Today I’m especially interested in AI agents, MCP, backend infrastructure, and distributed systems. I enjoy building things, exploring how systems work under the hood, and turning ideas into software.",
    ],
  },
  projects: {
    label: "PROJECTS",
    details: {
      plewtus: {
        demo: "https://plewtus.vercel.app",
        tech: ["Go", "TypeScript", "CSS", "JavaScript", "Docker"],
        image: {
          src: "/projects/plewtus.jpg",
          width: 1024,
          height: 562,
          alt: "Plewtus federated search interface screenshot",
        },
      },
      denco: {
        tech: ["Go", "Shell", "PowerShell"],
        image: {
          src: "/projects/denco.png",
          width: 1024,
          height: 311,
          alt: "Denco BitTorrent TUI screenshot",
          contain: true,
        },
      },
      tabnaut: {
        tech: ["TypeScript", "Svelte", "CSS"],
        image: {
          src: "/projects/tabnaut.jpg",
          width: 1024,
          height: 642,
          alt: "Tabnaut browser agent extension screenshot",
        },
      },
      tew: {
        tech: ["Swift"],
      },
      "job-application-tracker": {
        title: "Job Tracker",
        demo: "https://job-application-tracker-ecru.vercel.app",
        tech: ["TypeScript", "CSS", "JavaScript"],
        image: {
          src: "/projects/job-application-tracker.png",
          width: 1024,
          height: 562,
          alt: "Job Tracker application landing page screenshot",
        },
      },
    } satisfies Record<string, ProjectMediaConfig>,
  },
  techStack: {
    label: "TECH STACK",
    layers: [
      { id: "Interface", code: "01", label: "INTERFACE" },
      { id: "Languages", code: "02", label: "LANGUAGES" },
      { id: "Backend", code: "03", label: "BACKEND & DATA" },
      { id: "Infra", code: "04", label: "INFRA" },
    ] satisfies readonly TechStackLayer[],
    items: [
      {
        name: "Go",
        category: "Languages",
        color: "#00ADD8",
        role: "Daemons, CLIs & search infra",
        projects: ["Plewtus", "Denco", "vfox", "gitea"],
        connects: ["MCP", "PostgreSQL", "Redis", "Docker", "Git", "Postman"],
      },
      {
        name: "Rust",
        category: "Languages",
        color: "#DEA584",
        role: "Local native desktop & systems",
        projects: ["Kakusu"],
        connects: ["GPUI", "Docker", "Git"],
      },
      {
        name: "Java",
        category: "Languages",
        color: "#ED8B00",
        role: "Backend services & DSA",
        connects: [
          "Spring Boot",
          "PostgreSQL",
          "Redis",
          "MongoDB",
          "Docker",
          "Git",
          "Postman",
        ],
      },
      {
        name: "TypeScript",
        category: "Languages",
        color: "#3178C6",
        role: "Full-stack web & extensions",
        projects: ["Tabnaut", "Plewtus", "Portfolio"],
        connects: [
          "Next.js",
          "React",
          "Tailwind CSS",
          "Svelte",
          "Node.js",
          "MCP",
          "Git",
        ],
      },
      {
        name: "Python",
        category: "Languages",
        color: "#3776AB",
        role: "AI workflows & scripting",
        connects: ["MCP", "PostgreSQL", "Redis", "Docker", "Postman"],
      },
      {
        name: "C++",
        category: "Languages",
        color: "#659AD2",
        role: "Low-level & systems code",
        connects: ["Git"],
      },
      {
        name: "Swift",
        category: "Languages",
        color: "#F05138",
        role: "Native macOS apps",
        projects: ["Tew"],
        connects: ["Git"],
      },
      {
        name: "Spring Boot",
        category: "Backend",
        color: "#6DB33F",
        role: "Production Java REST APIs",
        connects: [
          "Java",
          "PostgreSQL",
          "Redis",
          "MongoDB",
          "Docker",
          "Postman",
        ],
      },
      {
        name: "Node.js",
        category: "Backend",
        color: "#5FA04E",
        role: "JS runtimes & build tooling",
        connects: [
          "TypeScript",
          "Next.js",
          "React",
          "MongoDB",
          "Redis",
          "Docker",
          "Postman",
        ],
      },
      {
        name: "MCP",
        category: "Backend",
        color: "#A78BFA",
        role: "Agent tool & context protocols",
        projects: ["Plewtus"],
        connects: [
          "Go",
          "TypeScript",
          "Python",
          "Next.js",
          "Docker",
          "Postman",
        ],
      },
      {
        name: "PostgreSQL",
        category: "Backend",
        color: "#4169E1",
        role: "Relational storage & indexing",
        connects: ["Go", "Java", "Spring Boot", "Python", "Docker"],
      },
      {
        name: "Redis",
        category: "Backend",
        color: "#DC382D",
        role: "In-memory caching & queues",
        connects: ["Go", "Java", "Spring Boot", "Node.js", "Python", "Docker"],
      },
      {
        name: "MongoDB",
        category: "Backend",
        color: "#47A248",
        role: "Document data modeling",
        connects: ["Java", "Spring Boot", "Node.js", "Docker"],
      },
      {
        name: "Next.js",
        category: "Interface",
        color: "var(--ink)",
        role: "App Router & SSR apps",
        projects: ["Plewtus", "Portfolio"],
        connects: [
          "React",
          "Tailwind CSS",
          "TypeScript",
          "Node.js",
          "MCP",
          "Docker",
        ],
      },
      {
        name: "React",
        category: "Interface",
        color: "#61DAFB",
        role: "Interactive component UIs",
        projects: ["Plewtus", "Portfolio"],
        connects: ["Next.js", "Tailwind CSS", "TypeScript", "Node.js"],
      },
      {
        name: "Tailwind CSS",
        category: "Interface",
        color: "#38BDF8",
        role: "Design tokens & utility CSS",
        projects: ["Portfolio"],
        connects: ["Next.js", "React", "Svelte", "TypeScript"],
      },
      {
        name: "Svelte",
        category: "Interface",
        color: "#FF3E00",
        role: "Lightweight extension UI",
        projects: ["Tabnaut"],
        connects: ["TypeScript", "Tailwind CSS", "Git"],
      },
      {
        name: "GPUI",
        category: "Interface",
        color: "#F59E0B",
        role: "GPU-accelerated Rust UI",
        projects: ["Kakusu"],
        connects: ["Rust", "Git"],
      },
      {
        name: "Docker",
        category: "Infra",
        color: "#2496ED",
        role: "Reproducible container builds",
        projects: ["Plewtus"],
        connects: [
          "Go",
          "Rust",
          "Java",
          "Spring Boot",
          "Node.js",
          "MCP",
          "PostgreSQL",
          "Redis",
          "MongoDB",
          "Next.js",
        ],
      },
      {
        name: "Git",
        category: "Infra",
        color: "#F05032",
        role: "Version control & upstream PRs",
        projects: ["vfox", "gitea"],
        connects: [
          "Go",
          "Rust",
          "TypeScript",
          "Java",
          "C++",
          "Swift",
          "Svelte",
          "GPUI",
        ],
      },
      {
        name: "Postman",
        category: "Infra",
        color: "#FF6C37",
        role: "API inspection & testing",
        connects: ["Go", "Java", "Spring Boot", "Node.js", "MCP", "Python"],
      },
    ] satisfies readonly TechStackItem[],
  },
  resume: {
    label: "Resume",
    href: "/Eshaan_Dogra_Resume.pdf",
  },
  games: {
    label: "FAVOURITE GAMES",
    items: [
      {
        title: "Cyberpunk 2077",
        studio: "CD PROJEKT RED",
        image: "/games/cyberpunk.jpg",
        alt: "Cyberpunk 2077 official poster",
      },
      {
        title: "The Walking Dead",
        studio: "Telltale Games",
        image: "/games/the-walking-dead.jpg",
        alt: "The Walking Dead by Telltale official poster",
      },
      {
        title: "Counter-Strike 2",
        studio: "Valve",
        image: "/games/cs2.jpg",
        alt: "Counter-Strike 2 official poster",
      },
      {
        title: "Minecraft",
        studio: "Mojang Studios",
        image: "/games/minecraft.jpg",
        alt: "Minecraft official poster",
      },
    ] satisfies readonly FavoriteGame[],
  },
  contact: {
    label: "CONTACT",
    heading: "Say hi.",
    email: "eshaandogra7@gmail.com",
    copyright: "© 2026 Eshaan Dogra",
  },
} as const;
