// Grouped by discipline so the skills section can render clusters instead
// of one flat wall of badges. Add new stacks (mobile, desktop) as new groups.

export const skillsData = [
  {
    id: "frontend",
    label: { en: "Frontend", de: "Frontend" },
    accent: "cyan",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "backend",
    label: { en: "Backend", de: "Backend" },
    accent: "violet",
    items: ["Node.js", "Express", "PostgreSQL", "REST APIs", "Prisma"],
  },
  {
    id: "systems",
    label: { en: "Systems & Security", de: "Systeme & Sicherheit" },
    accent: "emerald",
    items: ["Python", "Rust", "Linux", "Networking", "SQLite"],
  },
  {
    id: "ai-tools",
    label: { en: "AI & Tooling", de: "KI & Werkzeuge" },
    accent: "amber",
    items: ["OpenAI API", "Git", "Docker", "Vercel", "Figma"],
  },
];

export const statsData = [
  { value: "25+", label: { en: "Projects built", de: "Entwickelte Projekte" } },
  { value: "3", label: { en: "Languages spoken", de: "Gesprochene Sprachen" } },
];
