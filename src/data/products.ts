export const productsData = [
  {
    id: "pr1",
    name: "Industrial Workstation Series",
    category: "Office Equipment",
    description:
      "Heavy-duty ergonomic workstations designed for industrial and office environments. Powder-coated steel frames with modular accessories.",
    image: "/images/products/workstation.svg",
    specifications: [
      "Load capacity: 250 kg",
      "Powder-coated steel frame",
      "Modular accessory system",
      "Available in 3 sizes",
    ],
    inquiryNote: "Bulk order discounts available",
  },
  {
    id: "pr2",
    name: "Corporate Merchandise Pack",
    category: "Corporate Merchandise",
    description:
      "Branded corporate merchandise including apparel, bags, and desk accessories customized to your company identity.",
    image: "/images/products/merchandise-pack.svg",
    specifications: [
      "Custom branding & embroidery",
      "Premium fabric & materials",
      "Full-color printing",
      "Minimum order: 100 units",
    ],
    inquiryNote: "Design consultation included",
  },
  {
    id: "pr3",
    name: "Heavy-Duty Pallet Racking",
    category: "Industrial Products",
    description:
      "Pallet racking systems for warehouse and distribution centers. Adjustable beam levels with high load-bearing capacity.",
    image: "/images/products/pallet-racking.svg",
    specifications: [
      "Load capacity: up to 3,000 kg per level",
      "Adjustable beam levels",
      "Galvanized steel finish",
      "Quick assembly system",
    ],
    inquiryNote: "Site survey available on request",
  },
  {
    id: "pr4",
    name: "Executive Office Furniture",
    category: "Office Equipment",
    description:
      "Executive office desks, chairs, and storage units with premium finishes for professional workspaces.",
    image: "/images/products/executive-furniture.svg",
    specifications: [
      "Hardwood & veneer finishes",
      "Ergonomic seating",
      "Lockable storage",
      "Assembled & installed",
    ],
    inquiryNote: "Space planning included",
  },
  {
    id: "pr5",
    name: "PPE & Safety Supplies",
    category: "Industrial Products",
    description:
      "Personal protective equipment and safety supplies for construction, industrial, and commercial work sites.",
    image: "/images/products/ppe-supplies.svg",
    specifications: [
      "Certified safety gear",
      "High-visibility apparel",
      "Respiratory & fall protection",
      "Bulk packaging available",
    ],
    inquiryNote: "Contract supply available",
  },
  {
    id: "pr6",
    name: "Commodity Bulk Goods",
    category: "General Goods",
    description:
      "General goods and commodities for bulk commercial distribution across retail, industrial, and institutional channels.",
    image: "/images/products/bulk-goods.svg",
    specifications: [
      "Multiple commodity categories",
      "Bulk & pallet quantities",
      "Nationwide distribution",
      "Quality-inspected stock",
    ],
    inquiryNote: "Quote based on volume",
  },
];

export type Product = (typeof productsData)[number];

export const productCategories = [
  "All",
  "Office Equipment",
  "Corporate Merchandise",
  "Industrial Products",
  "General Goods",
];

