"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, GithubIcon, LinkedinIcon } from "lucide-react";
import { Button } from "../ui/button";
import * as framerMotion from "framer-motion";

const { motion } = framerMotion;

const XLogo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// Code snippets with static coordinates to prevent hydration mismatch and layout shifts
const codeSnippets = [
  { text: "function sayHello() { console.log('Hello, world!'); }", top: "12%", left: "4%", rotate: -5 },
  { text: "const engineer = { name: 'Emmanuel', role: 'Frontend Engineer' };", top: "20%", right: "4%", rotate: 4 },
  { text: "const fetchData = async () => { const res = await fetch('/api'); }", top: "42%", left: "2%", rotate: -3 },
  { text: "for (let i = 0; i < 10; i++) { console.log(i); }", top: "62%", right: "2%", rotate: 6 },
  { text: "<Hero title='Welcome to my Portfolio' />", top: "78%", left: "4%", rotate: -4 },
  { text: "export const skills = ['React', 'Next.js', 'TypeScript'];", top: "88%", right: "4%", rotate: 2 },
];

const floatingAnimation = {
  initial: { opacity: 0.3, y: 0 },
  animate: {
    opacity: [0.3, 0.55, 0.3],
    y: [-5, 5, -5],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

export default function Hero() {
  return (
    <div className="relative w-full min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center py-16 text-center overflow-hidden bg-background text-foreground">
      {/* Subtle grid backdrop */}
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] pointer-events-none" />

      {/* Scattered Code Background with Floating and Pulsing Effects */}
      {codeSnippets.map((snippet, index) => (
        <motion.span
          key={index}
          className="hidden md:block absolute text-muted-foreground text-xs sm:text-sm font-mono pointer-events-none select-none whitespace-nowrap"
          style={{
            top: snippet.top,
            left: "left" in snippet ? snippet.left : undefined,
            right: "right" in snippet ? snippet.right : undefined,
            transform: `rotate(${snippet.rotate}deg)`,
          }}
          variants={floatingAnimation}
          initial="initial"
          animate="animate"
        >
          {snippet.text}
        </motion.span>
      ))}

      {/* Main Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 space-y-7 max-w-3xl px-6"
      >
        <div className="space-y-5">
          <div className="flex flex-col items-center gap-4">
            <Image
              src="/Emma-profile.webp"
              alt="Emmanuel Agboola"
              width={128}
              height={128}
              className="w-28 h-28 rounded-full mx-auto object-cover ring-4 ring-muted"
              priority
            />
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 backdrop-blur px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to senior frontend roles &amp; select projects
            </div>
          </div>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Frontend Engineer · 5+ Years · 7 Industries
          </p>

          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl lg:text-6xl">
            Hi, I&apos;m Emmanuel Agboola
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I build high-performance, scalable web applications that feel effortless —
            five years of shipping production products across marketplaces, e-commerce,
            real estate, education, creative studios, and more.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/project">
              View my work
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/contact">Hire me</Link>
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <a href="/Emmanuel_Agboola_CV1.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Résumé
            </a>
          </Button>
        </div>

        <div className="flex justify-center gap-2 pt-2">
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/TomDevy/"
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="GitHub"
            className="p-2.5 rounded-lg hover:bg-muted transition"
          >
            <GithubIcon className="w-5 h-5" />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="https://www.linkedin.com/in/emmanuel-agboola-tom"
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="LinkedIn"
            className="p-2.5 rounded-lg hover:bg-muted transition"
          >
            <LinkedinIcon className="w-5 h-5" />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="https://x.com/Tom_Agboola"
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="X (Twitter)"
            className="p-2.5 rounded-lg hover:bg-muted transition"
          >
            <XLogo className="w-5 h-5" />
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}
