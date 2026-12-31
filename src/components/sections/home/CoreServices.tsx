"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function CoreServices() {
  return (
    <section className="bg-surface">
      <div className="max-w-[1320px] mx-auto px-6 py-28 lg:py-36">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-16 bg-accent rounded" />
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Our Services
            </span>
          </div>
          <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mb-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight">
              Core Capabilities
            </h2>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-neutral-600 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Three primary service categories, each supported by deep operational
            capability and professional execution.
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-8"
        >
          {servicesData.map((service, i) => (
            <motion.div
              key={service.id}
              variants={staggerItem}
              initial="hidden"
              animate="visible"
              custom={i}
              className="group relative"
            >
              <div className="relative h-64 rounded-2xl overflow-hidden border border-surface bg-white shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:border-primary/30">
                <Image
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  fill unoptimized unoptimized
                  sizes="(max-width: 768px) 100vw, 400px"
                 unoptimized/>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-5 line-clamp-3">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-accent text-sm font-medium group-hover:translate-x-1 transition-transform">
                    View Details <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm text-neutral-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <Link href="/services">
            <button className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors">
              Explore All Services <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}



