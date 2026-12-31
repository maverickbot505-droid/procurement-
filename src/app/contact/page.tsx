import { Metadata } from "next";
import Navbar from "@/components/nav/Navbar";
import Footer from "@/components/footer/Footer";
import { Section, Container } from "@/components/ui/section";
import Image from "next/image";
import ContactForm from "./ContactForm";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.name}`,
  description: "Get in touch with Meridian Procurement Group for procurement, contracting, and supply inquiries.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main className="flex-1">
        <section className="relative min-h-[45vh] flex items-center justify-center overflow-hidden bg-primary">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/60 to-primary/90" />
          <div className="relative z-10 px-6 py-20 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Get in Touch
            </h1>
            <p className="text-lg text-neutral-200 max-w-2xl mx-auto">
              Discuss your procurement, contracting, or supply requirements
              with our team.
            </p>
          </div>
        </section>

        <ContactForm />

        <Section padding="xl" background="surface">
          <Container>
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
                Visit Us
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Our office is located at {siteConfig.contact.address}.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-surface shadow-sm aspect-[16/9] relative">
              <div className="absolute inset-0 flex items-center justify-center bg-surface text-neutral-400">
                <svg className="h-12 w-12 opacity-50" fill unoptimized="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="ml-2 text-sm font-medium">Interactive map placeholder</p>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}


