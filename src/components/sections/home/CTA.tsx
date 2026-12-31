"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInUp } from "@/lib/animations";
import { siteConfig } from "@/data/config";

export default function CTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 py-28 lg:py-36">
        <div className="relative rounded-3xl overflow-hidden border border-white/60 bg-primary shadow-2xl text-center sm:text-left">
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage:
                "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22100%25%22%20height=%22100%25%22%3E%3Cfilter%20id=%22noise%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.65%22%20numOctaves=%223%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23noise)%22%20opacity=%220.4%22/%3E%3C/svg%3E)",
            }}
          />
          <div className="absolute top-0 left-0 w-72 h-72 bg-accent/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/3" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#3b82f6]/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/2" />

          <div className="relative z-10 p-10 sm:p-16">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                New Project Inquiry
              </span>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="mb-8 sm:mb-10"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
                Let&apos;s Discuss Your Next Project.
              </h2>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="text-neutral-200 text-lg leading-relaxed mb-10 max-w-lg sm:max-w-none sm:text-left mx-auto sm:mx-0"
            >
              From strategic sourcing and contracting to commercial supply and
              logistics, our team is ready to support your requirements.
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
              <Link href="/contact">
                <button className="flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-medium rounded-xl hover:bg-accent/90 transition-colors group">
                  {siteConfig.cta.primary} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/services">
                <button className="flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-colors backdrop-blur-sm">
                  {siteConfig.cta.secondary}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

