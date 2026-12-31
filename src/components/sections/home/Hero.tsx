"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Zap, ShieldCheck, Truck } from "lucide-react";
import Hero3D from "@/components/3d/Hero3D";
import { fadeIn, staggerItem } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] sm:min-h-[100vh] flex items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-main.svg"
          alt="Professional construction and logistics site at dusk"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fill unoptimized unoptimized
          sizes="(max-width: 768px) 100vw, 1200px"
          priority
         unoptimized/>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/80" />
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000000_70%,transparent_70%)] opacity-40 pointer-events-none"
          style={{ backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22100%25%22%20height=%22100%25%22%3E%3Cfilter%20id=%22noise%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.65%22%20numOctaves=%223%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23noise)%22%20opacity=%220.4%22/%3E%3C/svg%3E)" }}
        />
      </div>

      <div className="absolute top-1/2 right-10 -translate-y-1/2 hidden lg:block z-10 w-[320px] h-[420px] pointer-events-none opacity-90 drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)]">
        <Hero3D className="w-full h-full" />
      </div>

      <div className="relative z-20 flex flex-col items-center text-center px-6 md:px-12 py-20 sm:py-24 lg:py-32">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-1 w-12 bg-accent rounded" />
          <span className="text-sm font-semibold text-accent/90 tracking-wider uppercase">
            International Procurement & Supply
          </span>
        </div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 tracking-tight">
            Delivering Excellence Through{" "}
            <span className="text-accent">Procurement, Contracting & Commercial Solutions.</span>
          </h1>
          <p className="text-lg sm:text-xl text-neutral-200 leading-relaxed mb-10 max-w-2xl mx-auto">
            Your trusted partner for strategic procurement, professional
            contracting, and comprehensive merchandise solutions. We connect
            resources, expertise, and execution to deliver lasting value.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/services">
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-medium rounded-xl hover:bg-accent hover:text-white transition-all duration-300">
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link href="/contact">
              <button className="flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                Request a Consultation
              </button>
            </Link>
          </div>
        </motion.div>

        <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row gap-6 items-center justify-center opacity-80">
          {[
            { icon: Zap, label: "Strategic Sourcing" },
            { icon: ShieldCheck, label: "Quality Assurance" },
            { icon: Truck, label: "Global Logistics" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              variants={staggerItem}
              initial="hidden"
              animate="visible"
              custom={i}
              className="flex items-center gap-3 px-4 py-2 rounded-lg bg-white/10 border border-white/10 backdrop-blur-sm text-sm font-medium text-white"
            >
              <item.icon className="h-4 w-4 text-accent" />
              {item.label}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce text-neutral-400">
        <ArrowRight className="h-5 w-5" />
      </div>
    </section>
  );
}






