"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Package, ShieldCheck, Truck } from "lucide-react";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const steps = [
  {
    step: "01",
    title: "Consultation & Requirements",
    icon: Search,
    text: "We begin with a detailed discovery session to understand your procurement, contracting, or supply objectives and constraints.",
  },
  {
    step: "02",
    title: "Planning & Strategic Sourcing",
    icon: MapPin,
    text: "Our team develops a sourcing strategy, identifies qualified suppliers, and plans execution with cost and quality in mind.",
  },
  {
    step: "03",
    title: "Procurement & Execution",
    icon: Package,
    text: "Suppliers are engaged, contracts awarded, and materials or works procured and executed under professional supervision.",
  },
  {
    step: "04",
    title: "Quality Control",
    icon: ShieldCheck,
    text: "Rigorous inspections and quality checks are performed at every stage to ensure compliance with specifications.",
  },
  {
    step: "05",
    title: "Delivery & Completion",
    icon: Truck,
    text: "Materials are delivered, works completed, and the project closed out with full documentation and handover.",
  },
];

export default function Process() {
  return (
    <section className="bg-surface">
      <div className="max-w-[1320px] mx-auto px-6 py-28 lg:py-36">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-16 bg-accent rounded" />
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Our Process
            </span>
          </div>
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight mb-6">
              A Proven Delivery Methodology
            </h2>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-full bg-primary/10" />
          <div className="grid md:grid-cols-5 gap-4 lg:gap-8 items-start">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                variants={staggerItem}
                initial="hidden"
                animate="visible"
                custom={i}
                className="flex flex-col items-center gap-4 relative z-10"
              >
                <div className="w-14 h-14 rounded-full bg-white border-2 border-primary flex items-center justify-center shadow-lg">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center max-w-xs">
                  <span className="text-xs font-bold text-accent uppercase tracking-widest mb-1">
                    {step.step}
                  </span>
                  <h4 className="text-lg font-bold text-primary mb-2">{step.title}</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {step.text}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden lg:block w-1 h-6 bg-accent" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
