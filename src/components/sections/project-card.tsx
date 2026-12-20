"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "../ui/card";
import { Badge } from "../ui/badge";

export interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  category?: string;
  tech?: string[];
  githubUrl?: string;
  liveUrl?: string;
  index: number;
  compact?: boolean;
}

export function ProjectCard({
  title,
  description,
  image,
  category,
  tech = [],
  githubUrl,
  liveUrl,
  index,
  compact = false,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: Math.min(index, 5) * 0.08, duration: 0.45 }}
      className="h-full"
    >
      <Card className="group h-full overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative aspect-video overflow-hidden bg-muted"
            aria-label={`Open ${title} live site`}
          >
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-black opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Visit site <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
            {category && (
              <Badge
                variant="secondary"
                className="absolute top-4 left-4 bg-background/90 backdrop-blur text-foreground border border-border"
              >
                {category}
              </Badge>
            )}
          </a>
        </CardHeader>
        <CardContent className="p-6 flex-1 flex flex-col">
          <CardTitle className="mb-2 text-xl leading-snug">{title}</CardTitle>
          <CardDescription className={compact ? "line-clamp-3 leading-relaxed" : "leading-relaxed"}>
            {description}
          </CardDescription>
          {tech.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </CardContent>
        <CardFooter className="px-6 pb-6 pt-0 gap-3">
          {githubUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                Code
              </a>
            </Button>
          )}
          {liveUrl && (
            <Button size="sm" asChild>
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-3.5 w-3.5" />
                Live site
              </a>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
