const fs = require("fs");
const path = require("path");
const root = "C:/Users/jiggy/Documents/procurement/public/images";
const accent = "#C5A059";
const accentGlow = "#E8D5B2";
const primary = "#0B1120";
const primaryDark = "#070A14";
const surface = "#F7F8FA";
const textLight = "#FFFFFF";
const textMuted = "#94A3B8";

const images = [
  { dir: "hero", file: "hero-main", w: 1600, h: 900, title: "Strategic Procurement", sub: "Logistics & Distribution Center", icon: "warehouse", gradient: [primary, primaryDark] },
  { dir: "intro", file: "company", w: 800, h: 600, title: "Corporate Leadership", sub: "Executive Team & Management", icon: "team", gradient: [primary, primaryDark] },
  { dir: "services", file: "procurement", w: 800, h: 600, title: "Procurement & Supply", sub: "Strategic Sourcing & Supplier Management", icon: "cube", gradient: [primary, primaryDark] },
  { dir: "services", file: "contracting", w: 800, h: 600, title: "General Contracting", sub: "Construction & Project Execution", icon: "building", gradient: [primary, primaryDark] },
  { dir: "services", file: "merchandise", w: 800, h: 600, title: "Merchandise & Commercial Supply", sub: "Corporate Products & Distribution", icon: "package", gradient: [primary, primaryDark] },
  { dir: "services", file: "hero", w: 1600, h: 600, title: "Our Service Capabilities", sub: "Procurement &bull; Contracting &bull; Commercial Supply", icon: "hexagon", gradient: [primary, primaryDark] },
  { dir: "projects", file: "hero", w: 1600, h: 600, title: "Selected Works", sub: "Project Portfolio & Case Studies", icon: "grid", gradient: [primary, primaryDark] },
  { dir: "projects", file: "logistics-hub", w: 800, h: 600, title: "Metro Logistics Hub", sub: "Distribution Center &bull; Metro City, MC", icon: "warehouse", gradient: [primary, primaryDark] },
  { dir: "projects", file: "office-complex", w: 800, h: 600, title: "Harborview Office Complex", sub: "Commercial Construction &bull; Harbor District", icon: "building", gradient: [primary, primaryDark] },
  { dir: "projects", file: "supply-corridor", w: 800, h: 600, title: "Industrial Supply Corridor", sub: "Strategic Sourcing &bull; Regional Trade Zone", icon: "cube", gradient: [primary, primaryDark] },
  { dir: "projects", file: "transit-works", w: 800, h: 600, title: "Transit Infrastructure Works", sub: "Civil Engineering &bull; North Corridor", icon: "road", gradient: [primary, primaryDark] },
  { dir: "projects", file: "merchandise-program", w: 800, h: 600, title: "Corporate Merchandise Program", sub: "Branded Products &bull; National Distribution", icon: "package", gradient: [primary, primaryDark] },
  { dir: "projects", file: "cold-storage", w: 800, h: 600, title: "Cold Storage Facility", sub: "Industrial Construction &bull; Port Gateway", icon: "snowflake", gradient: [primary, primaryDark] },
  { dir: "products", file: "hero", w: 1600, h: 600, title: "Commercial Products Showcase", sub: "Office Equipment &bull; Merchandise &bull; Industrial Goods", icon: "cube", gradient: [primary, primaryDark] },
  { dir: "products", file: "workstation", w: 800, h: 600, title: "Industrial Workstation Series", sub: "Office Equipment &bull; Ergonomic Design", icon: "desk", gradient: [primary, primaryDark] },
  { dir: "products", file: "merchandise-pack", w: 800, h: 600, title: "Corporate Merchandise Pack", sub: "Branded Products &bull; Custom Design", icon: "shirt", gradient: [primary, primaryDark] },
  { dir: "products", file: "pallet-racking", w: 800, h: 600, title: "Heavy-Duty Pallet Racking", sub: "Industrial Products &bull; Warehouse Systems", icon: "cube", gradient: [primary, primaryDark] },
  { dir: "products", file: "executive-furniture", w: 800, h: 600, title: "Executive Office Furniture", sub: "Office Equipment &bull; Premium Finishes", icon: "chair", gradient: [primary, primaryDark] },
  { dir: "products", file: "ppe-supplies", w: 800, h: 600, title: "PPE & Safety Supplies", sub: "Industrial Products &bull; Certified Safety Gear", icon: "shield", gradient: [primary, primaryDark] },
  { dir: "products", file: "bulk-goods", w: 800, h: 600, title: "Commodity Bulk Goods", sub: "General Goods &bull; Commercial Distribution", icon: "package", gradient: [primary, primaryDark] },
  { dir: "testimonials", file: "daniel", w: 400, h: 400, title: "Daniel Reyes", sub: "Operations Director", icon: "user", gradient: [primary, primaryDark] },
  { dir: "testimonials", file: "sarah", w: 400, h: 400, title: "Sarah Chen", sub: "Project Manager", icon: "user", gradient: [primary, primaryDark] },
  { dir: "testimonials", file: "marcus", w: 400, h: 400, title: "Marcus Okafor", sub: "Chief Procurement Officer", icon: "user", gradient: [primary, primaryDark] },
  { dir: "about", file: "hero", w: 1600, h: 600, title: "About Us", sub: "Corporate Headquarters & Leadership", icon: "building", gradient: [primary, primaryDark] },
  { dir: "about", file: "team", w: 800, h: 600, title: "Management Team", sub: "Professional Staff & Experts", icon: "team", gradient: [primary, primaryDark] },
];

const icons = {
  warehouse: `<rect x="20%" y="30%" width="60%" height="35%" fill="none" stroke="${accent}" strokeWidth="3" rx="4"/><rect x="25%" y="35%" width="15%" height="10%" fill="${accent}"/><rect x="45%" y="35%" width="15%" height="10%" fill="${accent}"/><rect x="60%" y="35%" width="15%" height="10%" fill="${accent}"/><line x1="20%" y1="50%" x2="80%" y2="50%" stroke="${accent}" strokeWidth="2"/><circle cx="30%" cy="62%" r="3%" fill="${accent}"/><circle cx="50%" cy="62%" r="3%" fill="${accent}"/><circle cx="70%" cy="62%" r="3%" fill="${accent}"/>`,
  building: `<rect x="25%" y="25%" width="50%" height="50%" fill="none" stroke="${accent}" strokeWidth="3" rx="4"/><rect x="30%" y="30%" width="40%" height="20%" fill="${accent}"/><rect x="35%" y="55%" width="10%" height="15%" fill="${accent}"/><rect x="55%" y="55%" width="10%" height="15%" fill="${accent}"/><line x1="25%" y1="75%" x2="75%" y2="75%" stroke="${accent}" strokeWidth="2"/>`,
  package: `<rect x="25%" y="30%" width="50%" height="45%" fill="none" stroke="${accent}" strokeWidth="3" rx="4"/><rect x="25%" y="30%" width="50%" height="8%" fill="${accent}"/><line x1="35%" y1="30%" x2="35%" y2="75%" stroke="${accent}" strokeWidth="2"/><line x1="65%" y1="30%" x2="65%" y2="75%" stroke="${accent}" strokeWidth="2"/><rect x="42%" y="38%" width="16%" height="6%" fill="${accent}"/>`,
  hexagon: `<polygon points="50%,10% 90%,10% 100%,50% 90%,90% 50%,90% 10%,50%" fill="none" stroke="${accent}" strokeWidth="3"/><polygon points="50%,20% 80%,20% 90%,50% 80%,80% 50%,80% 20%,80%" fill="${accent}" opacity="0.15"/><rect x="47%" y="47%" width="6%" height="6%" fill="${accent}"/>`,
  grid: `<rect x="15%" y="15%" width="25%" height="25%" fill="${accent}" opacity="0.3"/><rect x="45%" y="15%" width="25%" height="25%" fill="${accent}" opacity="0.3"/><rect x="75%" y="15%" width="10%" height="25%" fill="${accent}" opacity="0.3"/><rect x="15%" y="45%" width="25%" height="25%" fill="${accent}" opacity="0.3"/><rect x="45%" y="45%" width="25%" height="25%" fill="${accent}" opacity="0.3"/><rect x="75%" y="45%" width="10%" height="25%" fill="${accent}" opacity="0.3"/><rect x="15%" y="75%" width="25%" height="10%" fill="${accent}" opacity="0.3"/><rect x="45%" y="75%" width="25%" height="10%" fill="${accent}" opacity="0.3"/><rect x="75%" y="75%" width="10%" height="10%" fill="${accent}" opacity="0.3"/>`,
  road: `<rect x="0%" y="40%" width="100%" height="20%" fill="${primaryDark}"/><rect x="0%" y="47%" width="100%" height="6%" fill="${accent}"/><rect x="0%" y="53%" width="100%" height="20%" fill="${primaryDark}"/><rect x="10%" y="30%" width="15%" height="15%" fill="${accent}" rx="2"/><rect x="35%" y="30%" width="15%" height="15%" fill="${accent}" rx="2"/><rect x="60%" y="30%" width="15%" height="15%" fill="${accent}" rx="2"/><rect x="85%" y="30%" width="15%" height="15%" fill="${accent}" rx="2"/>`,
  snowflake: `<line x1="50%" y1="15%" x2="50%" y2="85%" stroke="${accent}" strokeWidth="3"/><line x1="15%" y1="50%" x2="85%" y2="50%" stroke="${accent}" strokeWidth="3"/><line x1="25%" y1="25%" x2="75%" y2="75%" stroke="${accent}" strokeWidth="2"/><line x1="75%" y1="25%" x2="25%" y2="75%" stroke="${accent}" strokeWidth="2"/><circle cx="50%" cy="50%" r="6%" fill="${accent}"/><circle cx="30%" cy="30%" r="2%" fill="${accent}"/><circle cx="70%" cy="70%" r="2%" fill="${accent}"/><circle cx="30%" cy="70%" r="2%" fill="${accent}"/><circle cx="70%" cy="30%" r="2%" fill="${accent}"/>`,
  user: `<circle cx="50%" cy="32%" r="18%" fill="${accent}"/><path d="M 20% 70% Q 50% 45% 80% 70% L 80% 85% L 20% 85% Z" fill="none" stroke="${accent}" strokeWidth="3"/><circle cx="35%" cy="78%" r="4%" fill="${accent}"/><circle cx="65%" cy="78%" r="4%" fill="${accent}"/>`,
  team: `<circle cx="30%" cy="35%" r="14%" fill="${accent}"/><circle cx="50%" cy="30%" r="16%" fill="${accent}"/><circle cx="70%" cy="35%" r="14%" fill="${accent}"/><rect x="20%" y="55%" width="15%" height="20%" fill="${accent}" opacity="0.8"/><rect x="42%" y="50%" width="16%" height="25%" fill="${accent}" opacity="0.8"/><rect x="65%" y="55%" width="15%" height="20%" fill="${accent}" opacity="0.8"/>`,
  cube: `<rect x="35%" y="25%" width="30%" height="30%" fill="none" stroke="${accent}" strokeWidth="3"/><rect x="40%" y="30%" width="20%" height="20%" fill="${accent}"/><polygon points="50%,25% 80%,45% 50%,65% 20%,45%" fill="none" stroke="${accent}" strokeWidth="3"/><rect x="45%" y="45%" width="10%" height="10%" fill="${accent}"/>`,
  desk: `<rect x="25%" y="40%" width="50%" height="8%" fill="${accent}"/><rect x="20%" y="30%" width="60%" height="12%" fill="none" stroke="${accent}" strokeWidth="2"/><rect x="30%" y="42%" width="15%" height="18%" fill="${accent}"/><rect x="55%" y="42%" width="15%" height="18%" fill="${accent}"/><rect x="35%" y="62%" width="10%" height="5%" fill="${accent}" opacity="0.5"/><rect x="55%" y="62%" width="10%" height="5%" fill="${accent}" opacity="0.5"/>`,
  chair: `<rect x="35%" y="30%" width="30%" height="8%" fill="${accent}"/><rect x="40%" y="38%" width="20%" height="25%" fill="${accent}"/><rect x="30%" y="65%" width="40%" height="8%" fill="${accent}"/><rect x="35%" y="73%" width="8%" height="7%" fill="${accent}"/><rect x="57%" y="73%" width="8%" height="7%" fill="${accent}"/>`,
  shirt: `<path d="M 30% 40% L 50% 25% L 70% 40% L 70% 70% L 30% 70% Z" fill="none" stroke="${accent}" strokeWidth="3"/><rect x="45%" y="25%" width="10%" height="15%" fill="${accent}"/><rect x="35%" y="70%" width="10%" height="10%" fill="${accent}" opacity="0.6"/><rect x="55%" y="70%" width="10%" height="10%" fill="${accent}" opacity="0.6"/>`,
  shield: `<path d="M 50% 15% Q 75% 15% 75% 35% Q 75% 60% 50% 80% Q 25% 60% 25% 35% Q 25% 15% 50% 15%" fill="none" stroke="${accent}" strokeWidth="3"/><rect x="45%" y="35%" width="10%" height="8%" fill="${accent}"/><line x1="35%" y1="50%" x2="65%" y2="50%" stroke="${accent}" strokeWidth="2"/><line x1="50%" y1="35%" x2="50%" y2="65%" stroke="${accent}" strokeWidth="2"/>`,
};

function svgContent(img) {
  const [g1, g2] = img.gradient;
  const iconSvg = icons[img.icon] || icons.cube;
  const isPortrait = img.w === img.h;

  const decor = isPortrait
    ? `<circle cx="${img.w * 0.8}" cy="${img.h * 0.2}" r="${img.w * 0.15}" fill="${accent}" opacity="0.1"/><circle cx="${img.w * 0.2}" cy="${img.h * 0.8}" r="${img.w * 0.1}" fill="${accent}" opacity="0.08"/>`
    : `<rect x="${img.w * 0.05}" y="${img.h * 0.05}" width="${img.w * 0.3}" height="${img.h * 0.03}" fill="${accent}" opacity="0.2"/><circle cx="${img.w * 0.85}" cy="${img.h * 0.15}" r="${img.w * 0.08}" fill="${accent}" opacity="0.1"/>`;

  const titleY = isPortrait ? img.h * 0.72 : img.h * 0.58;
  const subY = isPortrait ? img.h * 0.82 : img.h * 0.68;
  const titleSize = isPortrait ? 16 : 24;
  const subSize = isPortrait ? 12 : 14;

  return `<svg width="${img.w}" height="${img.h}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${img.w} ${img.h}" role="img" aria-label="${img.title}">
  <defs>
    <linearGradient id="grad-${img.file}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${g1}"/>
      <stop offset="100%" stop-color="${g2}"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="15"/>
      <feOffset dx="0" dy="10" result="offsetblur"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.3"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="${img.w}" height="${img.h}" fill="url(#grad-${img.file})"/>
  <rect x="0" y="0" width="${img.w}" height="4" fill="${accent}"/>
  ${decor}
  <g filter="url(#shadow)">${iconSvg}</g>
  <text x="${img.w / 2}" y="${titleY}" font-family="system-ui, -apple-system, sans-serif" font-size="${titleSize}" font-weight="700" fill="${textLight}" text-anchor="middle" letter-spacing="0.5">${img.title}</text>
  <text x="${img.w / 2}" y="${subY}" font-family="system-ui, -apple-system, sans-serif" font-size="${subSize}" fill="${textMuted}" text-anchor="middle">${img.sub}</text>
  <text x="${img.w / 2}" y="${img.h - 30}" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="rgba(255,255,255,0.25)" text-anchor="middle" letter-spacing="1">Representative imagery — replace with company photography</text>
</svg>`;
}

let count = 0;
for (const img of images) {
  const dirPath = path.join(root, img.dir);
  fs.mkdirSync(dirPath, { recursive: true });
  const filePath = path.join(dirPath, img.file + ".svg");
  fs.writeFileSync(filePath, svgContent(img));
  count++;
}
console.log("Generated " + count + " professional SVG images.");
