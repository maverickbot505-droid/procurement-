"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInLeft, fadeInRight, fadeInUp } from "@/lib/animations";
import { siteConfig } from "@/data/config";

export default function CompanyIntro() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 py-28 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-16 bg-accent rounded" />
              <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                About the Company
              </span>
            </div>
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              animate="visible"
              className="mb-8"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight mb-6">
                Built on Reliability, Delivered with Excellence
              </h2>
              <p className="text-neutral-600 leading-relaxed text-lg mb-8 max-w-lg">
                We are an international procurement, general contracting, and
                commercial supply partner serving clients across industries. Our
                operational capacity and technical expertise allow us to manage
                complex supply chains, execute large-scale projects, and deliver
                commercial products — on time, to specification, and within
                budget.
              </p>
              <Link href="/about">
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-xl hover:bg-accent/90 transition-colors group">
                  Learn More <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <motion.div
              variants={fadeInRight}
              initial="hidden"
              animate="visible"
              className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/50"
            >
              <Image
                src="/images/intro/company.svg"
                alt="Professional team reviewing project plans at a construction site"
                className="absolute inset-0 w-full h-full object-cover object-center"
                fill unoptimized unoptimized
                sizes="(max-width: 768px) 100vw, 600px"
               unoptimized/>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-primary text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                  Operational Excellence
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Strategic Sourcing",
              text: "Deep supplier network and competitive procurement across industrial, commercial, and merchandise categories.",
            },
            {
              title: "End-to-End Execution",
              text: "From consultation and planning through procurement, quality control, and final delivery.",
            },
            {
              title: "Global Delivery",
              text: "Reliable logistics and distribution capability with professional project supervision.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={i * 0.1}
              className="p-6 rounded-xl border border-surface bg-white/80 backdrop-blur-sm"
            >
              <h3 className="text-lg font-bold text-primary mb-3">{item.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}





