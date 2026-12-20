"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Camera,
  GraduationCap,
  Palette,
  ShoppingBag,
  Store,
} from "lucide-react";
import { domainMeta, projects } from "../../data/projects";

const iconMap = {
  store: Store,
  camera: Camera,
  bag: ShoppingBag,
  building: Building2,
  graduation: GraduationCap,
  briefcase: Briefcase,
  palette: Palette,
};

export default function Domains() {
  return (
    <section className="py-20 sm:py-24 bg-muted/30 border-y border-border">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-12 space-y-3"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Industries
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Seven domains, one standard of craft
          </h2>
          <p className="text-muted-foreground text-lg">
            Five years of shipping across very different products has taught me how to
            adapt fast, ask the right questions, and build interfaces that fit each
            business — not just the last one I worked on.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domainMeta.map((domain, index) => {
            const Icon = iconMap[domain.icon];
            const domainProjects = projects.filter((p) => p.category === domain.label);
            return (
              <motion.div
                key={domain.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(index, 5) * 0.06, duration: 0.4 }}
                className={`rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
                  index === 6 ? "lg:col-span-3" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="w-10 h-10 rounded-lg bg-foreground text-background flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-muted-foreground">
                    {domainProjects.length} {domainProjects.length === 1 ? "project" : "projects"}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{domain.label}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                  {domain.blurb}
                </p>
                <p className="mt-4 text-xs text-muted-foreground/80">
                  {domainProjects.map((p) => p.title.split(" — ")[0]).join(" · ")}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
