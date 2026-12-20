"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "../../data/projects";
import { ProjectCard } from "./project-card";
import { Button } from "../ui/button";

export default function FeaturedProjects() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Selected work
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Recent projects, shipped and live
            </h2>
            <p className="text-muted-foreground text-lg">
              Real products for real clients — from editorial photography platforms and art
              galleries to marketplaces, storefronts, and investment tools.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/project">
              View all projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
