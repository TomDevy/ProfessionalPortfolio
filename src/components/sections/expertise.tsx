"use client";
import React from "react";
import { motion } from "framer-motion";
import { Bot, Code2, Server, Sparkles, Zap } from "lucide-react";
import { aiWorkflow, skillGroups } from "../../data/profile";

const iconMap = {
  code: Code2,
  sparkles: Sparkles,
  server: Server,
  zap: Zap,
};

export default function Expertise() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-12 space-y-3"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Capabilities
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            A full toolkit for modern web products
          </h2>
          <p className="text-muted-foreground text-lg">
            I work across the whole frontend surface — and I&apos;m comfortable going
            fullstack when a product needs a CMS, payments, or a custom backend.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07, duration: 0.4 }}
                className="rounded-xl border border-border p-6 bg-card"
              >
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{group.title}</h3>
                <ul className="mt-4 space-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-foreground/60" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-4 rounded-xl border border-border bg-muted/30 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center gap-6"
        >
          <div className="w-12 h-12 rounded-lg bg-foreground text-background flex items-center justify-center shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div className="flex-1 space-y-2">
            <h3 className="text-lg font-semibold">{aiWorkflow.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
              {aiWorkflow.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 lg:max-w-xs">
            {aiWorkflow.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
