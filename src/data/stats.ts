export const testimonialsData = [
  {
    id: "t1",
    name: "Daniel Reyes",
    role: "Operations Director",
    company: "Apex Manufacturing Co.",
    image: "/images/testimonials/daniel.svg",
    content:
      "Meridian transformed our procurement process. Their strategic sourcing reduced our material costs by a meaningful margin while improving supplier reliability across the board.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Sarah Chen",
    role: "Project Manager",
    company: "Horizon Developments",
    image: "/images/testimonials/sarah.svg",
    content:
      "Professional execution from start to finish. The project was delivered on schedule and to specification. Their team is responsive, capable, and detail-oriented.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Marcus Okafor",
    role: "Chief Procurement Officer",
    company: "Global Trade Partners",
    image: "/images/testimonials/marcus.svg",
    content:
      "A dependable partner for commercial supply and logistics. Their merchandise program has streamlined our office and industrial procurement nationwide.",
    rating: 5,
  },
];

export type Testimonial = (typeof testimonialsData)[number];

export const statsData = [
  {
    label: "Projects Completed",
    value: 142,
    suffix: "+",
  },
  {
    label: "Clients Served",
    value: 68,
    suffix: "+",
  },
  {
    label: "Products Supplied",
    value: 12000,
    suffix: "+",
  },
  {
    label: "Years of Experience",
    value: 12,
    suffix: "+",
  },
];

export type Stat = (typeof statsData)[number];

