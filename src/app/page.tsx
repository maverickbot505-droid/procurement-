import { Metadata } from "next";
import Hero from "@/components/sections/home/Hero";
import CompanyIntro from "@/components/sections/home/CompanyIntro";
import CoreServices from "@/components/sections/home/CoreServices";
import WhyChooseUs from "@/components/sections/home/WhyChooseUs";
import CompanyStats from "@/components/sections/home/CompanyStats";
import FeaturedProjects from "@/components/sections/home/FeaturedProjects";
import Process from "@/components/sections/home/Process";
import Testimonials from "@/components/sections/home/Testimonials";
import CTA from "@/components/sections/home/CTA";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Strategic Procurement & Commercial Supply`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} | Strategic Procurement & Commercial Supply`,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [{ url: siteConfig.ogImage }],
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <CompanyIntro />
      <CoreServices />
      <WhyChooseUs />
      <CompanyStats />
      <FeaturedProjects />
      <Process />
      <Testimonials />
      <CTA />
    </main>
  );
}
