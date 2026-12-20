"use client";
import React from "react";
import { motion } from "framer-motion";
import { stats } from "../../data/profile";

export default function Stats() {
  return (
    <section className="border-y border-border bg-muted/30">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-2 divide-x divide-y divide-border sm:divide-y-0 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="px-4 py-8 sm:py-10 text-center"
            >
              <div className="text-4xl sm:text-5xl font-bold tracking-tight">
                {stat.value}
              </div>
              <p className="mt-2 text-sm text-muted-foreground text-balance">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
