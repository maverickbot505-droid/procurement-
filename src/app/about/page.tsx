import { Metadata } from "next";
import Navbar from "@/components/nav/Navbar";
import Footer from "@/components/footer/Footer";
import { Section, Container } from "@/components/ui/section";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
  description: "Learn about Meridian Procurement Group, our mission, vision, and capabilities.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main className="flex-1">
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-primary">
          <Image
            src="/images/about/hero.svg"
            alt="Corporate office building facade"
            className="absolute inset-0 w-full h-full object-cover object-center"
            fill unoptimized unoptimized
            sizes="(max-width: 768px) 100vw, 1400px"
            priority
           unoptimized/>
          <div className="absolute inset-0 bg-primary/80" />
          <div className="relative z-10 px-6 py-20 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              About Us
            </h1>
            <p className="text-lg text-neutral-200 max-w-2xl mx-auto">
              Our mission, vision, and the capabilities that drive our delivery.
            </p>
          </div>
        </section>

        <Container>
          <Section padding="xl" background="white">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 space-y-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider">
                  Who We Are
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight">
                  A Trusted Name in Procurement & Supply
                </h2>
                <p className="text-neutral-600 leading-relaxed text-lg">
                  {siteConfig.description}
                </p>
                <p className="text-neutral-600 leading-relaxed text-lg mt-4">
                  With over a decade of operational experience, we connect
                  resources, expertise, and execution to deliver lasting value
                  for our clients across procurement, contracting, and commercial
                  supply.
                </p>
                <Link href="/contact">
                  <button className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors">
                    Contact Us
                  </button>
                </Link>
              </div>
              <div className="order-1 lg:order-2 relative h-[500px] rounded-2xl overflow-hidden shadow-xl border border-white/60">
                <Image
                  src="/images/about/team.svg"
                  alt="Professional team in discussion"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  fill unoptimized unoptimized
                  sizes="(max-width: 768px) 100vw, 600px"
                 unoptimized/>
              </div>
            </div>
          </Section>
        </Container>

        <Container>
          <Section padding="xl" background="surface">
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider">
                Corporate Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight mb-6">
                Mission & Vision
              </h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="p-8 rounded-2xl border border-surface bg-white shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-accent text-white flex items-center justify-center text-sm font-bold">M</span>
                  Mission
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  To be the most reliable procurement and contracting partner,
                  delivering quality solutions that drive our clients&apos;
                  success.
                </p>
              </div>
              <div className="p-8 rounded-2xl border border-surface bg-white shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-accent text-white flex items-center justify-center text-sm font-bold">V</span>
                  Vision
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  To set the benchmark for excellence in commercial supply and
                  project execution across the markets we serve.
                </p>
              </div>
            </div>
          </Section>
        </Container>
      </main>
      <Footer />
    </div>
  );
}




