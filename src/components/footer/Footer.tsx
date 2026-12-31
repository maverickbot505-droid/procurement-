import * as React from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { siteConfig } from "@/data/config";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Products", href: "/products" },
  ],
  Services: [
    { label: "Procurement & Supply", href: "/services#procurement" },
    { label: "General Contracting", href: "/services#contracting" },
    { label: "Merchandise & Supply", href: "/services#merchandise" },
    { label: "Project Management", href: "/services#project-management" },
    { label: "Logistics & Delivery", href: "/services#logistics" },
  ],
  Legal: [
    { label: "Privacy Policy", href: siteConfig.legal.privacyPolicy },
    { label: "Terms & Conditions", href: siteConfig.legal.termsConditions },
  ],
};

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-primary text-neutral-300">
      <div className="border-y border-white/5">
        <div className="max-w-[1320px] mx-auto px-6 py-12 md:py-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div className="col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-6 w-6 text-accent" />
                <span className="text-xl font-bold text-white tracking-tight">
                  {siteConfig.name}
                </span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
                {siteConfig.shortDescription}. Delivering excellence through
                strategic procurement, professional contracting, and commercial
                supply solutions.
              </p>
              <div className="flex gap-3 mt-6">
                {Object.entries(siteConfig.social).map(([key]) => (
                  <a
                    key={key}
                    href={siteConfig.social[key as keyof typeof siteConfig.social]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg flex items-center justify-center border border-white/10 hover:border-accent hover:text-accent transition-colors text-white text-sm"
                    aria-label={key}
                  >
                    <span className="sr-only">{key}</span>
                    <svg width="16" height="16" fill unoptimized="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.374 0 12c0 3.308 1.338 6.289 3.436 8.495l-.129 1.523L6 20.25l3.493-3.42c.418-.43 1.053-.347 1.485.083l2.011 2.011L19.5 20.25l-1.13-1.129c1.49-.773 2.47-2.318 2.47-4.123C22 8.31 17.776 4 12 4S2 8.31 2 12c0 3.419 1.643 6.453 4.182 8.398l-.249 1.195L6 17.25l2.237-2.229c.44-.438.262-1.212-.187-1.642l-1.954-1.912c-.613-.599-1.472-.64-2.096-.05L2 14.25l1.524-1.129C5.695 13.527 4.5 11.269 4.5 8.59c0-2.027 1.192-3.78 2.886-4.807L6 3.75 2.237 5.98c-.216.16-.477.023-.647-.193L1.5 4.5l1.129-1.524c.218-.295.72-.361 1.017-.138l1.532 1.492c1.118-1.737 2.949-2.857 5.023-2.857S12 5.315 12 7.05c0 .821-.237 1.6-.627 2.253l1.531 1.492c.296-.223.799-.156 1.017.138L22.5 4.5l-1.129 1.524c-.17.216-.431.353-.647.193L21 14.25l-2.045 1.524c-.624-.59-1.483-.549-2.096.05l-1.954 1.912c-.449.43-.627 1.204-.187 1.642L18 17.25l-1.751-1.747c2.539-1.945 4.182-4.979 4.182-8.398C22 8.31 17.776 4 12 4" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([title, items]) => (
              <div key={title}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
                  {title}
                </h3>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "text-sm text-neutral-400 hover:text-accent transition-colors"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-primary/80 border-t border-white/5">
        <div className="max-w-[1320px] mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
            <p>
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href={siteConfig.legal.privacyPolicy}
                className="hover:text-accent transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href={siteConfig.legal.termsConditions}
                className="hover:text-accent transition-colors"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


