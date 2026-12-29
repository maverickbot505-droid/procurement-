export const servicesData = [
  {
    id: "procurement",
    title: "Procurement & Supply",
    category: "Procurement",
    description:
      "Strategic sourcing and supplier management for materials, equipment, and industrial goods. We optimize your supply chain for cost, quality, and reliability.",
    image: "/images/services/procurement.svg",
    features: [
      "Strategic sourcing",
      "Supplier management",
      "Materials & equipment procurement",
      "Logistics coordination",
      "Bulk purchasing & distribution",
    ],
    icon: "Package",
    href: "/services#procurement",
  },
  {
    id: "contracting",
    title: "General Contracting",
    category: "Contracting",
    description:
      "End-to-end construction and civil works execution, from project planning through delivery. Experienced project supervision and infrastructure delivery.",
    image: "/images/services/contracting.svg",
    features: [
      "Construction & renovation",
      "Civil & infrastructure works",
      "Project execution",
      "Maintenance & installation",
      "Project supervision & management",
    ],
    icon: "Building2",
    href: "/services#contracting",
  },
  {
    id: "merchandise",
    title: "Merchandise & Commercial Supply",
    category: "Commercial Supply",
    description:
      "Corporate merchandise, office equipment, industrial products, and general commodities with bulk commercial distribution capabilities.",
    image: "/images/services/merchandise.svg",
    features: [
      "Corporate merchandise",
      "Office equipment & supplies",
      "Industrial products",
      "General goods & commodities",
      "Bulk commercial distribution",
    ],
    icon: "Box",
    href: "/services#merchandise",
  },
];

export type Service = (typeof servicesData)[number];

