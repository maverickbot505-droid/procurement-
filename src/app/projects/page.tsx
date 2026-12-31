import { Metadata } from "next";
import Navbar from "@/components/nav/Navbar";
import Footer from "@/components/footer/Footer";
import { Section, Container } from "@/components/ui/section";
import Image from "next/image";
import ProjectGrid from "./ProjectGrid";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.name}`,
  description: "Selected procurement, contracting, and supply projects delivered by Meridian Procurement Group.",
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main className="flex-1">
        <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-primary">
          <Image
            src="/images/projects/hero.svg"
            alt="Completed construction and logistics projects"
            className="absolute inset-0 w-full h-full object-cover object-center"
            fill unoptimized unoptimized
            sizes="(max-width: 768px) 100vw, 1400px"
            priority
           unoptimized/>
          <div className="absolute inset-0 bg-primary/80" />
          <div className="relative z-10 px-6 py-20 text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider">
              Projects & Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Selected Works
            </h1>
            <p className="text-lg text-neutral-200 max-w-2xl mx-auto">
              A portfolio of procurement, contracting, and supply engagements
              delivered across sectors.
            </p>
          </div>
        </section>

        <ProjectGrid />
      </main>
      <Footer />
    </div>
  );
}





