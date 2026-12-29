"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { statsData } from "@/data/stats";
import { formatNumber } from "@/lib/utils";

export default function CompanyStats() {
  const statsRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <section className="bg-surface border-y border-surface/50">
      <div className="max-w-[1320px] mx-auto px-6 py-20 lg:py-28">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" ref={statsRef}>
          {statsData.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              className="text-center p-6 rounded-xl bg-white border border-surface"
            >
              <motion.span
                className="text-4xl sm:text-5xl font-bold text-primary tracking-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              >
                {isInView ? formatNumber(stat.value) : "0"}
              </motion.span>
              <span className="block mt-2 text-sm font-medium text-neutral-600">
                {stat.label}
              </span>
              <span className="text-xs text-neutral-400">{stat.suffix}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
