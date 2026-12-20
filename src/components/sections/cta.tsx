"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "../ui/button";

export default function CTA() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-foreground text-background px-6 py-16 sm:px-12 text-center"
        >
          <div className="absolute inset-0 bg-dot opacity-20" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <p className="text-sm font-semibold uppercase tracking-widest text-background/60">
              Let&apos;s build something
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Five years in. Still obsessed with the details.
            </h2>
            <p className="text-background/70 text-lg">
              Whether it&apos;s a new product, a rebuild, or a team that needs a
              dependable frontend engineer — I&apos;d love to hear about it.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90" asChild>
                <Link href="/contact">
                  Get in touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-background/30 text-background hover:bg-background/10 hover:text-background"
                asChild
              >
                <a href="/Emmanuel_Agboola_CV1.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Download résumé
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
