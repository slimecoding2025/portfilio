"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { projectsData } from "@/data/projects";
import { revealUp } from "@/hooks/useScrollReveal";
import ProjectCard from "./ProjectCard";

const FILTERS = ["all", "web", "security", "systems"];
const PAGE = 8;

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(PAGE);
  const matching = projectsData.filter((p) => filter === "all" || p.group === filter);

  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-content px-6">
        <motion.p {...revealUp} className="font-mono text-[13px] text-signal-cyan">
          {t.projects.title}
        </motion.p>
        <motion.h2
          {...revealUp}
          className="mt-3 max-w-[26ch] text-balance font-display text-2xl font-semibold text-ink sm:text-3xl"
        >
          {t.projects.lead}
        </motion.h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => {
                setFilter(id);
                setLimit(PAGE);
              }}
              className={`relative rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === id ? "border-signal-cyan text-void" : "border-line text-ink-dim hover:text-ink"
              }`}
            >
              {filter === id && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-signal-cyan" />
              )}
              <span className="relative">{t.projects.filters[id]}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-6">
          {matching.slice(0, limit).map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {limit < matching.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setLimit(limit + PAGE)}
              className="rounded-lg border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-signal-cyan/50 hover:text-signal-cyan"
            >
              {t.projects.more} ({matching.length - limit})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
