"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Building2, ArrowRight } from "lucide-react";
import { siteConfig, type NavItem } from "@/data/config";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";

const links: NavItem[] = siteConfig.nav.filter((n) => n.name !== "Home");

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-50 flex flex-col"
        >
          <div className="relative flex items-center justify-between px-6 py-4 bg-white border-b border-surface">
            <Link href="/" className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold text-primary tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-neutral hover:bg-surface transition-colors"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col gap-1 px-6 py-6 overflow-y-auto">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-neutral transition-colors hover:bg-surface hover:text-primary"
              >
                {item.name}
                <ArrowRight className="h-4 w-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity ml-2" />
              </Link>
            ))}
          </nav>
          <div className="px-6 py-6 border-t border-surface">
            <Button asChild size="lg" className="w-full">
              <Link href="/contact">{siteConfig.cta.primary}</Link>
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [currentPath, setCurrentPath] = React.useState(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => currentPath === href;

  const headerClass = cn(
    "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
    scrolled
      ? "bg-white/90 backdrop-blur-md border-b border-surface shadow-sm"
      : "bg-transparent"
  );

  return (
    <>
      <header className={headerClass} aria-label="Main navigation">
        <div className="relative z-20">
          <div className="flex items-center justify-between px-6 py-4 md:px-8 md:py-5">
            <Link href="/" className="flex items-center gap-2">
              <Building2 className="h-7 w-7 text-accent" />
              <span className="text-xl font-bold text-primary tracking-tight">
                {siteConfig.name}
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "text-primary"
                      : "text-neutral hover:text-primary"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <Button asChild size="sm" className="ml-4">
                <Link href="/contact">{siteConfig.cta.primary}</Link>
              </Button>
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden rounded-lg p-2 text-neutral hover:bg-surface transition-colors"
              aria-label="Open menu"
              aria-expanded={isOpen}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <div className="hidden md:block h-20" />
    </>
  );
}


