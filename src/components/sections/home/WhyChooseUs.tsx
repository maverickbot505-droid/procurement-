"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, Users, Award, Zap, Globe } from "lucide-react";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const features = [
  {
    icon: ShieldCheck,
    title: "Reliability & Accountability",
    text: "We take full ownership of every procurement and execution commitment, delivering on our promises.",
  },
  {
    icon: Truck,
    title: "Efficient Delivery",
    text: "Optimized logistics and distribution networks ensure timely delivery of materials, equipment, and merchandise.",
  },
  {
    icon: Users,
    title: "Experienced Personnel",
    text: "Seasoned procurement specialists, engineers, and project managers with deep industry knowledge.",
  },
  {
    icon: Award,
    title: "Quality Assurance",
    text: "Rigorous quality control at every stage — from supplier selection to final delivery and handover.",
  },
  {
    icon: Zap,
    title: "Competitive Procurement",
    text: "Strategic sourcing and bulk purchasing power that delivers cost-effective solutions without compromise.",
  },
  {
    icon: Globe,
    title: "Customer-Focused Solutions",
    text: "Tailored procurement, contracting, and supply strategies built around your specific business objectives.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white">
      <div className="max-w-[1320px] mx-auto px-6 py-28 lg:py-36">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-16 bg-accent rounded" />
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Why Choose Us
            </span>
          </div>
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight mb-6">
              A Partner You Can Rely On
            </h2>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-neutral-600 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            We combine operational scale with personal service — delivering
            credibility, quality, and results you can measure.
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={staggerItem}
              initial="hidden"
              animate="visible"
              custom={i}
              className="p-6 rounded-xl border border-surface bg-white hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors mb-4">
                <feature.icon className="h-5 w-5" />
              </div>
              <h4 className="text-lg font-bold text-primary mb-2">{feature.title}</h4>
              <p className="text-sm text-neutral-600 leading-relaxed">{feature.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
