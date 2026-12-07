export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface AboutMetaItem {
  label: string;
  value: string;
}

export interface SoftwareApp {
  name: string;
  note: string;
  icon: string;
  url: string;
  fullBleed?: boolean;
}

export interface ProjectMediaConfig {
  title?: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
    contain?: boolean;
  };
  status?: {
    label: string;
    color: string;
  };
}

export interface TimelineEntry {
  date: string;
  title: string;
  description: string;
}

export interface ResumePanel {
  title: string;
  items: readonly string[];
}

export type ToolId =
  | "vercel"
  | "nextjs"
  | "react"
  | "tailwindcss"
  | "typescript"
  | "prismic"
  | "supabase"
  | "prisma"
  | "mongodb"
  | "figma"
  | "git"
  | "github"
  | "docker"
  | "openai"
  | "slidesgo"
  | "javascript"
  | "nodejs"
  | "angular";

export interface ToolItem {
  id: ToolId;
  title: string;
  wide?: boolean;
}

export const portfolioData = {
  githubUsername: "7Eshaan",
  projectLimit: 4,
  seo: {
    title: "Eshaan Dogra — Full Stack Developer",
    description:
      "Eshaan Dogra — Full Stack Developer personal portfolio featuring projects, experience, and contact details.",
  },
  navLinks: [
    { label: "ABOUT", href: "#about" },
    { label: "PROJECTS", href: "#projects" },
    { label: "RESUME", href: "#resume" },
    { label: "CONTACT", href: "#contact" },
  ] satisfies readonly NavLink[],
  socialLinks: [
    { label: "Twitter / X", href: "https://x.com/eshawwn" },
    { label: "Github", href: "https://github.com/7Eshaan" },
    { label: "Linkedin", href: "https://www.linkedin.com/in/eshaan-dogra" },
  ] satisfies readonly SocialLink[],
  hero: {
    greeting: "Hello, world! 👋",
    hiText: "Hi, I'm",
    name: "Eshaan Dogra",
    rolePrefix: "Personal portfolio",
    roleHighlight: "/ FULL STACK DEVELOPER",
    badge: "Creative",
    photo: {
      src: "/pfp.jpg",
      alt: "Eshaan Dogra's profile picture",
      width: 946,
      height: 518,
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
    meta: [
      { label: "Currently working:", value: "Freelance" },
      { label: "Currently learning:", value: "Mobile Development" },
      { label: "Achievement:", value: "100+ projects completed" },
    ] satisfies readonly AboutMetaItem[],
  },
  tools: {
    label: "TOOLS & SOFTWARE I USE",
    upperRow: [
      { id: "vercel", title: "Vercel" },
      { id: "nextjs", title: "Next.js" },
      { id: "react", title: "React" },
      { id: "tailwindcss", title: "Tailwind CSS", wide: true },
      { id: "typescript", title: "TypeScript" },
      { id: "prismic", title: "Prismic", wide: true },
      { id: "supabase", title: "Supabase" },
      { id: "prisma", title: "Prisma" },
      { id: "mongodb", title: "MongoDB" },
    ] satisfies readonly ToolItem[],
    lowerRow: [
      { id: "figma", title: "Figma" },
      { id: "git", title: "Git" },
      { id: "github", title: "GitHub" },
      { id: "docker", title: "Docker" },
      { id: "openai", title: "OpenAI" },
      { id: "slidesgo", title: "SlidesGo", wide: true },
      { id: "javascript", title: "JavaScript" },
      { id: "nodejs", title: "Node.js" },
      { id: "angular", title: "Angular" },
    ] satisfies readonly ToolItem[],
  },
  projects: {
    label: "PROJECTS",
    heading: "Collaboration fuels my creativity",
    details: {
      plewtus: {
        image: {
          src: "/projects/plewtus.jpg",
          width: 1024,
          height: 562,
          alt: "Plewtus federated search interface screenshot",
        },
      },
      denco: {
        image: {
          src: "/projects/denco.png",
          width: 1024,
          height: 311,
          alt: "Denco BitTorrent TUI screenshot",
          contain: true,
        },
      },
      tabnaut: {
        image: {
          src: "/projects/tabnaut.jpg",
          width: 1024,
          height: 642,
          alt: "Tabnaut browser agent extension screenshot",
        },
      },
      "job-application-tracker": {
        title: "Job Tracker",
        image: {
          src: "/projects/job-application-tracker.png",
          width: 1024,
          height: 562,
          alt: "Job Tracker application landing page screenshot",
        },
      },
    } satisfies Record<string, ProjectMediaConfig>,
  },
  resume: {
    label: "RESUME",
    heading: "My experience over the years",
    timeline: [
      {
        date: "2023 — Present",
        title: "Freelance Web Development",
        description:
          "I work closely with clients to understand their needs and deliver customized solutions that meet their goals.",
      },
      {
        date: "2022 — 2023",
        title: "Full Stack Web Developer at Freelance",
        description:
          "I collaborated with cross-functional teams to design, develop, and maintain web applications.",
      },
      {
        date: "2021 — 2022",
        title: "Frontend Developer at Dreamix",
        description:
          "I contributed to the development of responsive and accessible web interfaces, ensuring optimal user experiences.",
      },
    ] satisfies readonly TimelineEntry[],
    panels: [
      {
        title: "Tech Stack",
        items: ["Next.js", "React.js", "Tailwind CSS", "Supabase", "Prisma"],
      },
      {
        title: "Certifications",
        items: [
          "Scrum Fundamentals with Certifications",
          "Full Stack Web Development",
          "UI/UX Design Professional Certificate",
        ],
      },
    ] satisfies readonly ResumePanel[],
  },
  contact: {
    headingLine1: "Let's build something",
    headingLine2: "awesome together",
    email: "eshaandogra7@gmail.com",
    copyright: "© 2024 Eshaan Dogra. All rights reserved.",
  },
} as const;
