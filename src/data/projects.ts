export const projectsData = [
  {
    id: "p1",
    title: "Metro Logistics Hub",
    category: "Logistics & Warehousing",
    location: "Metro City, MC",
    description:
      "A 350,000 sq. ft. modern logistics and distribution center with automated material handling and cold-storage infrastructure.",
    image: "/images/projects/logistics-hub.svg",
    status: "Completed",
    year: "2024",
    client: "Confidential",
  },
  {
    id: "p2",
    title: "Harborview Office Complex",
    category: "Commercial Construction",
    location: "Harbor District",
    description:
      "A 12-storey Class-A commercial office development featuring curtain-wall façade, elevated mechanical systems, and premium fit-out.",
    image: "/images/projects/office-complex.svg",
    status: "Completed",
    year: "2023",
    client: "Private Developer",
  },
  {
    id: "p3",
    title: "Industrial Supply Corridor",
    category: "Procurement & Supply",
    location: "Regional Trade Zone",
    description:
      "Multi-year strategic sourcing program supplying industrial materials and equipment across three manufacturing sites.",
    image: "/images/projects/supply-corridor.svg",
    status: "Ongoing",
    year: "2024",
    client: "Manufacturing Group",
  },
  {
    id: "p4",
    title: "Transit Infrastructure Works",
    category: "Civil Engineering",
    location: "North Corridor",
    description:
      "Civil and infrastructure works supporting regional transit expansion, including roadworks, drainage, and utility relocation.",
    image: "/images/projects/transit-works.svg",
    status: "Completed",
    year: "2023",
    client: "Regional Transit Authority",
  },
  {
    id: "p5",
    title: "Corporate Merchandise Program",
    category: "Commercial Supply",
    location: "National",
    description:
      "Nationwide supply and distribution of branded corporate merchandise and office products to a 4,000-employee enterprise.",
    image: "/images/projects/merchandise-program.svg",
    status: "Completed",
    year: "2024",
    client: "Enterprise Client",
  },
  {
    id: "p6",
    title: "Cold Storage Facility",
    category: "Industrial Construction",
    location: "Port Gateway",
    description:
      "Temperature-controlled cold storage and distribution facility with insulated panel construction and refrigeration systems.",
    image: "/images/projects/cold-storage.svg",
    status: "Ongoing",
    year: "2025",
    client: "Food Distribution Co.",
  },
];

export type Project = (typeof projectsData)[number];

export const projectCategories = [
  "All",
  "Logistics & Warehousing",
  "Commercial Construction",
  "Procurement & Supply",
  "Civil Engineering",
  "Commercial Supply",
  "Industrial Construction",
];

