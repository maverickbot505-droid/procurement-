import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/nav/Navbar";
import Footer from "@/components/footer/Footer";
import { Section, Container } from "@/components/ui/section";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Truck, Users, MapPin } from "lucide-react";
import { projectsData, type Project } from "@/data/projects";
import { siteConfig } from "@/data/config";

export async function generateStaticParams() {
  return projectsData.map((p) => ({ id: p.id }));
}

function ProjectView({ project }: { project: Project }) {
  return (
    <>
      <section className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
          fill unoptimized unoptimized
          sizes="(max-width: 768px) 100vw, 1400px"
          priority
         unoptimized/>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="max-w-[1320px] mx-auto">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-accent text-primary text-xs font-bold uppercase tracking-wider">
              {project.status}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2 leading-tight">
              {project.title}
            </h1>
            <p className="text-neutral-200 text-lg max-w-xl">
              {project.category} &bull; {project.location} &bull; {project.year}
            </p>
          </div>
        </div>
      </section>

      <Container>
        <Section padding="xl" background="white">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden border border-surface shadow-sm">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[400px] object-cover object-center"
                  fill unoptimized unoptimized
                  sizes="(max-width: 768px) 100vw, 600px"
                 unoptimized/>
              </div>
              <div className="flex gap-4">
                <div className="flex-1 p-4 rounded-xl border border-surface bg-white/50">
                  <span className="text-xs font-bold text-accent uppercase tracking-wider">Location</span>
                  <p className="text-neutral-600 mt-1">{project.location}</p>
                </div>
                <div className="flex-1 p-4 rounded-xl border border-surface bg-white/50">
                  <span className="text-xs font-bold text-accent uppercase tracking-wider">Completed</span>
                  <p className="text-neutral-600 mt-1">{project.year}</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-primary">Project Overview</h2>
              <p className="text-neutral-600 leading-relaxed text-lg">
                {project.description}
              </p>

              <h3 className="text-xl font-bold text-primary mt-2 mb-4">Engagement Details</h3>
              <div className="space-y-4">
                {[
                  { label: "Category", value: project.category, icon: Users },
                  { label: "Location", value: project.location, icon: MapPin },
                  { label: "Status", value: project.status, icon: ShieldCheck },
                  { label: "Year", value: project.year, icon: Truck },
                ].map((detail) => (
                  <div key={detail.label} className="flex items-start gap-4">
                    <detail.icon className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{detail.label}</span>
                      <p className="text-neutral-900">{detail.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                <Link href="/contact">
                  <button className="flex-1 px-7 py-3.5 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors">
                    Request Similar Project
                  </button>
                </Link>
                <Link href="/projects">
                  <button className="px-7 py-3.5 border border-surface text-neutral-700 font-medium rounded-xl hover:bg-surface transition-colors">
                    Back to Gallery
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </Section>
      </Container>
    </>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main className="flex-1">
        <ProjectView project={project!} />
      </main>
      <Footer />
    </div>
  );
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const project = projectsData.find((p) => p.id === params.id);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | ${siteConfig.name}`,
    description: project.description,
  };
}




