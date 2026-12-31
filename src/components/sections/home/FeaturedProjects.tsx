"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { fadeInUp, staggerItem } from "@/lib/animations";

export default function FeaturedProjects() {
  const featured = projectsData.slice(0, 3);

  return (
    <section className="bg-white">
      <div className="max-w-[1320px] mx-auto px-6 py-28 lg:py-36">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-16 bg-accent rounded" />
              <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                Featured Projects
              </span>
            </div>
            <motion.div variants={fadeInUp} initial="hidden" animate="visible">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight mb-4">
                Selected Works
              </h2>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="text-neutral-600 text-lg leading-relaxed max-w-md"
            >
              A selection of procurement, contracting, and supply engagements
              delivered across sectors.
            </motion.div>
          </div>
          <Link href="/projects">
            <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mt-4 lg:mt-0">
              <button className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors">
                View All Projects <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              initial="hidden"
              animate="visible"
              custom={i}
              className="group rounded-2xl overflow-hidden border border-surface bg-white shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <Link href={`/projects/${project.id}`}>
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    fill unoptimized unoptimized
                    sizes="(max-width: 768px) 100vw, 360px"
                   unoptimized/>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white text-primary text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-accent uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-xs text-neutral-400">{project.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-1 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                    {project.location}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    View Project <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}



