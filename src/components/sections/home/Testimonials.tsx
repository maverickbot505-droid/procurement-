"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonialsData } from "@/data/stats";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Testimonials() {
  return (
    <section className="bg-white border-y border-surface/50">
      <div className="max-w-[1320px] mx-auto px-6 py-28 lg:py-36">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-16 bg-accent rounded" />
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Client Testimonials
            </span>
          </div>
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight mb-6">
              Trusted by Partners Worldwide
            </h2>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-neutral-600 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Representative feedback. Placeholder content — to be replaced with
            genuine client testimonials.
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonialsData.map((t, i) => (
            <motion.div
              key={t.id}
              variants={staggerItem}
              initial="hidden"
              animate="visible"
              custom={i}
              className="p-8 rounded-2xl border border-surface bg-white shadow-sm"
            >
              <div className="flex items-center gap-2 mb-6">
                <Quote className="h-5 w-5 text-accent" />
              </div>
              <p className="text-neutral-600 leading-relaxed mb-6">
                &quot;{t.content}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Image
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover object-center border border-accent/50"
                    fill unoptimized unoptimized
                    sizes="48px"
                   unoptimized/>
                  <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-accent rounded-full border-2 border-white" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">{t.name}</h4>
                  <p className="text-sm text-neutral-500">{t.role}, {t.company}</p>
                </div>
              </div>
              <div className="mt-4 flex text-accent">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="h-4 w-4">
                    &starf;
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}




