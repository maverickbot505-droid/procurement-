import React from "react";
import { Metadata } from "next";
import Navbar from "@/components/nav/Navbar";
import Footer from "@/components/footer/Footer";
import { Section, Container } from "@/components/ui/section";
import Link from "next/link";
import { Filter, ArrowRight } from "lucide-react";
import { projectsData, projectCategories } from "@/data/projects";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.name}`,
  description: "Selected procurement, contracting, and supply projects delivered by Meridian Procurement Group.",
};

export default function ProjectsPage() {
  const [category, setCategory] = React.useState("All");
  const [view, setView] = React.useState<"grid" | "list">("grid");

  const filtered = category === "All"
    ? projectsData
    : projectsData.filter((p) => p.category === category);

  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main className="flex-1">
        <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-primary">
          <img
            src="/images/projects/hero.svg"
            alt="Completed construction and logistics projects"
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ width: "100%", height: "100%" }}
            priority
          />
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

        <Container>
          <Section padding="xl" background="white">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-10">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-accent" />
                <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                  Project Gallery
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {projectCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      category === cat
                        ? "bg-primary text-white shadow-sm"
                        : "border border-surface bg-white text-neutral-600 hover:bg-surface hover:text-primary"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                {["grid", "list"] as const].map((v) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                      view === v
                        ? "bg-primary text-white shadow-sm"
                        : "border border-surface bg-white text-neutral-600 hover:bg-surface"
                    }`}
                  >
                    {v === "grid" ? (
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                    ) : (
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {view === "grid" ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: filtered.indexOf(project) * 0.05 }}
                    className="group rounded-2xl overflow-hidden border border-surface bg-white shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    <Link href={`/projects/${project.id}`}>
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          style={{ width: "100%", height: "100%" }}
                          priority
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-opacity duration-300" />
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
                        <p className="text-sm text-neutral-600 line-clamp-2 mb-4">
                          {project.location}
                        </p>
                        <div className="flex items-center gap-2 text-sm font-medium text-primary">
                          View Project <ArrowRight className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
                {filtered.length === 0 && (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-neutral-500">No projects found in this category.</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col lg:flex-row gap-6 rounded-xl border border-surface bg-white p-6 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="w-full lg:w-48 h-48 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-center"
                        style={{ width: "100%", height: "100%" }}
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-accent uppercase tracking-wider">
                            {project.category}
                          </span>
                          <span className="text-xs text-neutral-400">{project.year}</span>
                        </div>
                        <Link href={`/projects/${project.id}`}>
                          <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                            {project.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-neutral-600 line-clamp-3 mb-4">
                          {project.description}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-neutral-500">
                          <span>Location: {project.location}</span>
                          <span className="mx-2">•</span>
                          <span>Status: {project.status}</span>
                          <span className="mx-2">•</span>
                          <span>Client: {project.client}</span>
                        </div>
                      </div>
                      <Link href={`/projects/${project.id}`} className="mt-4 lg:mt-0 self-start lg:self-center">
                        <button className="inline-flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors">
                          View Project <ArrowRight className="h-3 w-3" />
                        </button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
                {filtered.length === 0 && (
                  <div className="py-20 text-center">
                    <p className="text-neutral-500">No projects found in this category.</p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-16 text-center border-t border-surface/50 pt-10">
              <p className="text-neutral-600 mb-4">
                Representative project imagery. Some engagements are shown as
                illustrative examples pending client clearance.
              </p>
            </div>
          </Section>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
