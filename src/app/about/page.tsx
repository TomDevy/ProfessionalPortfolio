"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, CheckCircle2, Download } from "lucide-react";
import { aiWorkflow, experience, skillGroups, stats } from "../../data/profile";
import { Button } from "../../components/ui/button";

export default function About() {
  return (
    <div className="container px-6 py-12 md:py-16 mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-16"
      >
        {/* Intro */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              About me
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Five years turning complex products into interfaces people love to use.
            </h1>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I&apos;m <strong className="text-foreground">Emmanuel Agboola</strong>, a
                results-oriented <strong className="text-foreground">Frontend Engineer</strong>{" "}
                with over five years of experience crafting high-performance, scalable web
                applications. My focus is delivering exceptional user experiences through
                technical excellence and strategic optimization.
              </p>
              <p>
                Across my career I&apos;ve shipped{" "}
                <strong className="text-foreground">13+ production projects</strong> spanning{" "}
                <strong className="text-foreground">seven industries</strong> — from
                editorial photography platforms and art galleries to marketplaces,
                e-commerce storefronts, real estate investment tools, and education.
                Along the way I&apos;ve improved user engagement by{" "}
                <strong className="text-foreground">35%</strong> and reduced page load
                times by <strong className="text-foreground">40%</strong> through modern
                architecture and performance tuning.
              </p>
              <p>
                I bridge design and engineering with pixel-perfect interfaces, robust
                API layers, and custom CMS and payment integrations — and I care just as
                much about the business outcome as the code behind it. I also use{" "}
                <strong className="text-foreground">modern AI tools</strong> deliberately
                to accelerate prototyping, debugging, and repetitive work, freeing more
                time for architecture, craft, and excellent delivery.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild>
                <Link href="/project">
                  Explore my work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="/Emmanuel_Agboola_CV1.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Download résumé
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-muted/30 p-6 space-y-5">
            <h2 className="text-lg font-semibold">At a glance</h2>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-background border border-border p-4">
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="mt-1 text-xs text-muted-foreground leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-background border border-border p-4">
              <p className="text-sm font-medium">Based in Nigeria · Working globally</p>
              <p className="text-xs text-muted-foreground mt-1">
                Clients and teams across Canada, the United States, and Nigeria.
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Core expertise
            </p>
            <h2 className="text-3xl font-bold tracking-tight">Skills &amp; toolkit</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.title} className="space-y-3">
                <h3 className="font-semibold">{group.title}</h3>
                <ul className="space-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-foreground/70 shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-border bg-muted/30 p-6 flex flex-col md:flex-row md:items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-foreground text-background flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">{aiWorkflow.title}</h3>
              <p className="text-muted-foreground leading-relaxed max-w-3xl">
                {aiWorkflow.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {aiWorkflow.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="grid lg:grid-cols-[1fr_1.4fr] gap-10">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Experience
              </p>
              <h2 className="text-3xl font-bold tracking-tight">Where I&apos;ve built</h2>
              <p className="text-muted-foreground leading-relaxed">
                Agency, product, and independent work — always close to the user and the
                business goal.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-6 space-y-2">
              <h3 className="font-semibold">Education</h3>
              <p className="text-sm font-medium">B.Tech Computer Science</p>
              <p className="text-sm text-muted-foreground">
                Federal University of Technology, Akure
              </p>
            </div>
          </div>

          <div className="border-l-2 border-border pl-6 sm:pl-8 space-y-10">
            {experience.map((job) => (
              <div key={`${job.role}-${job.company}`} className="relative">
                <div
                  className={`absolute -left-[33px] sm:-left-[41px] top-1.5 w-4 h-4 rounded-full border-2 border-background ${
                    job.current ? "bg-foreground" : "bg-muted-foreground/40"
                  }`}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold">{job.role}</h3>
                  {job.current && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-muted-foreground mt-1">
                  {job.company} · {job.period}
                </p>
                <ul className="mt-3 space-y-2 text-muted-foreground">
                  {job.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-foreground/60 shrink-0" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  );
}
