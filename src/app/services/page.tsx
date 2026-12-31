import { Metadata } from "next";
import Navbar from "@/components/nav/Navbar";
import Footer from "@/components/footer/Footer";
import { Section, Container } from "@/components/ui/section";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/config";

const detailedServices = [
  {
    id: "procurement",
    title: "Procurement & Strategic Sourcing",
    image: "/images/services/procurement.svg",
    description:
      "End-to-end strategic sourcing and supplier management for materials, equipment, and industrial goods. We leverage our supplier network to deliver cost-effective, high-quality procurement at scale.",
    scope: [
      "Supplier identification and qualification",
      "Strategic sourcing and negotiation",
      "Materials and equipment procurement",
      "Contract management",
      "Bulk purchasing and distribution",
      "Logistics coordination",
    ],
    benefits: [
      "Reduced procurement costs",
      "Qualified supplier base",
      "Faster sourcing cycles",
      "Transparent pricing",
    ],
  },
  {
    id: "contracting",
    title: "General Contracting",
    image: "/images/services/contracting.svg",
    description:
      "End-to-end construction and civil works execution, from project planning through delivery. Experienced project supervision and infrastructure delivery.",
    scope: [
      "Construction and renovation",
      "Civil and infrastructure works",
      "Project execution and supervision",
      "Maintenance and installation",
      "Site management",
    ],
    benefits: [
      "Single point of accountability",
      "Experienced site teams",
      "On-schedule delivery",
      "Quality-controlled execution",
    ],
  },
  {
    id: "construction",
    title: "Construction & Renovation",
    image: "/images/services/contracting.svg",
    description:
      "Commercial and industrial construction, fit-out, and renovation projects delivered to specification, on time, and within budget.",
    scope: [
      "Commercial construction",
      "Office and facility renovation",
      "Civil and infrastructure works",
      "MEP and fit-out works",
      "Project closeout",
    ],
    benefits: [
      "Turnkey delivery",
      "Regulatory compliance",
      "Quality finishes",
      "Minimal disruption",
    ],
  },
  {
    id: "project-management",
    title: "Project Management",
    image: "/images/services/procurement.svg",
    description:
      "Professional project management and support services covering planning, scheduling, cost control, and stakeholder coordination.",
    scope: [
      "Project planning and scheduling",
      "Cost estimating and control",
      "Risk management",
      "Stakeholder coordination",
      "Progress monitoring and reporting",
    ],
    benefits: [
      "Clear governance",
      "On-time delivery",
      "Budget adherence",
      "Proactive risk management",
    ],
  },
  {
    id: "supply",
    title: "Industrial & Commercial Supply",
    image: "/images/services/merchandise.svg",
    description:
      "Supply of industrial products, general goods, and commodities with bulk commercial distribution across retail, industrial, and institutional channels.",
    scope: [
      "Industrial products",
      "General goods and commodities",
      "Bulk commercial distribution",
      "Inventory management",
      "Warehousing and logistics",
    ],
    benefits: [
      "Nationwide distribution",
      "Quality-inspected stock",
      "Competitive pricing",
      "Reliable lead times",
    ],
  },
  {
    id: "merchandise",
    title: "Merchandise & Distribution",
    image: "/images/services/merchandise.svg",
    description:
      "Corporate merchandise, office equipment, and supplies with customization and bulk distribution capabilities.",
    scope: [
      "Corporate merchandise",
      "Office equipment and supplies",
      "Custom branding",
      "Bulk order fulfill unoptimizedment",
      "Nationwide distribution",
    ],
    benefits: [
      "Branded solutions",
      "Custom design support",
      "Bulk discounts",
      "Timely fulfill unoptimizedment",
    ],
  },
  {
    id: "logistics",
    title: "Logistics & Delivery",
    image: "/images/services/procurement.svg",
    description:
      "Logistics coordination, freight, and transportation services supporting supply chain and project delivery requirements.",
    scope: [
      "Freight and transportation",
      "Warehousing and storage",
      "Last-mile delivery",
      "Inventory management",
      "Supply chain coordination",
    ],
    benefits: [
      "End-to-end visibility",
      "Reliable transit times",
      "Flexible capacity",
      "Cost-optimized routing",
    ],
  },
];

export const metadata: Metadata = {
  title: `Our Services | ${siteConfig.name}`,
  description: "Detailed overview of our procurement, contracting, and commercial supply services.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main className="flex-1">
        <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-primary">
          <Image
            src="/images/services/hero.svg"
            alt="Industrial procurement and contracting operations"
            className="absolute inset-0 w-full h-full object-cover object-center"
            fill unoptimized unoptimized
            sizes="(max-width: 768px) 100vw, 1400px"
            priority
           unoptimized/>
          <div className="absolute inset-0 bg-primary/80" />
          <div className="relative z-10 px-6 py-20 text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Comprehensive Service Capabilities
            </h1>
            <p className="text-lg text-neutral-200 max-w-2xl mx-auto">
              Strategic procurement, general contracting, and commercial supply
              solutions delivered with operational excellence.
            </p>
          </div>
        </section>

        <Container>
          <Section padding="xl" background="white">
            {detailedServices.map((service, i) => (
              <section key={service.id} id={service.id} className="mb-24 lg:mb-32">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                  <div
                    className={i % 2 === 0 ? "order-2 lg:order-1" : "order-1 lg:order-2 relative h-[500px] rounded-2xl overflow-hidden shadow-xl border border-white/60"}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      fill unoptimized unoptimized
                      sizes="(max-width: 768px) 100vw, 600px"
                     unoptimized/>
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-primary text-xs font-bold uppercase tracking-wider backdrop-blur-sm shadow-sm">
                        Available Nationwide
                      </span>
                    </div>
                  </div>
                  <div
                    className={i % 2 === 0 ? "order-1 lg:order-2" : "order-2 lg:order-1 space-y-6"}
                  >
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider">
                      {service.title.split(" & ")[0]}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-neutral-600 leading-relaxed text-lg">
                      {service.description}
                    </p>

                    <div className="mt-8 space-y-4">
                      <h4 className="text-lg font-bold text-primary flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-accent text-white flex items-center justify-center text-xs font-bold">S</span>
                        Scope of Services
                      </h4>
                      <ul className="space-y-3 text-neutral-600 leading-relaxed">
                        {service.scope.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 space-y-4">
                      <h4 className="text-lg font-bold text-primary flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-accentBlue text-white flex items-center justify-center text-xs font-bold">B</span>
                        Key Benefits
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {service.benefits.map((item) => (
                          <div key={item} className="flex items-start gap-3 p-3 rounded-lg border border-surface bg-white/50 text-sm text-neutral-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link href="/contact">
                      <button className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors">
                        Request a Quote
                      </button>
                    </Link>
                  </div>
                </div>
              </section>
            ))}
          </Section>
        </Container>

        <Section padding="xl" background="surface" className="pt-0">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight mb-6">
              Ready to Discuss Your Requirements?
            </h2>
            <p className="text-neutral-600 text-lg mb-10 max-w-2xl mx-auto">
              Get in touch with our team to explore how we can support your
              procurement, contracting, or supply needs.
            </p>
            <Link href="/contact">
              <button className="px-8 py-4 bg-accent text-white font-medium rounded-xl hover:bg-accent/90 transition-colors">
                Request a Consultation
              </button>
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}





