"use client";
import React, { useMemo, useState } from "react";
import { ProjectCard } from "../../components/sections/project-card";
import { motion } from "framer-motion";
import { DOMAINS, Domain, projects } from "../../data/projects";

type Filter = "All" | Domain;

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const filters: Filter[] = ["All", ...DOMAINS];

  return (
    <div className="container px-6 py-12 md:py-16 mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-10"
      >
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Portfolio · 13 shipped projects · 7 industries
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Projects</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Five years of building for the web — marketplaces, e-commerce, editorial
            studios, real estate, education, and professional services. Every project
            here is live and engineered with attention to performance, detail, and the
            people who use it.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const active = filter === item;
            const count =
              item === "All"
                ? projects.length
                : projects.filter((p) => p.category === item).length;
            return (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-muted-foreground border-border hover:text-foreground hover:border-foreground/40"
                }`}
              >
                {item}
                <span className={`ml-2 text-xs ${active ? "text-background/70" : "text-muted-foreground/70"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} compact />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
