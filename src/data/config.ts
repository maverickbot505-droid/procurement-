/**
 * Central brand & company configuration.
 * Edit these values to customize the website for the actual company.
 * All company-specific claims, statistics, clients, and project history are
 * placeholders and MUST be replaced with verified information before launch.
 */

export const siteConfig = {
  name: "Meridian Procurement Group",
  tagline: "Strategic Procurement • General Contracting • Commercial Supply",
  description:
    "Your trusted partner for strategic procurement, professional contracting, and comprehensive merchandise solutions. We connect resources, expertise, and execution to deliver lasting value.",
  shortDescription:
    "International procurement, general contracting, and commercial supply solutions.",
  url: "https://example.com",
  ogImage: "/og-image.svg",

  colors: {
    primary: "#0B1120",
    primaryDark: "#070A14",
    accent: "#C5A059",
    accentLight: "#E8D5B2",
    accentBlue: "#0EA5E9",
    neutral: "#64748B",
    background: "#FFFFFF",
    surface: "#F7F8FA",
  },

  contact: {
    email: "hello@example.com",
    phone: "+1 (555) 010-2020",
    address:
      "1240 Commerce Boulevard, Suite 400, Metro City, MC 90210, United States",
    hours: "Monday – Friday, 8:00 AM – 6:00 PM",
  },

  social: {
    linkedin: "https://linkedin.com/company/example",
    twitter: "https://twitter.com/example",
    instagram: "https://instagram.com/example",
    facebook: "https://facebook.com/example",
  },

  legal: {
    privacyPolicy: "/privacy-policy",
    termsConditions: "/terms-conditions",
  },

  nav: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Products", href: "/products" },
    { name: "Contact Us", href: "/contact" },
  ],

  cta: {
    primary: "Request a Quote",
    secondary: "Request a Consultation",
  },
} as const;

export type NavItem = (typeof siteConfig.nav)[number];

