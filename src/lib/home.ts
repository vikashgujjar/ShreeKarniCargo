import {
  BadgeIndianRupee,
  Building2,
  CalendarCheck2,
  Factory,
  HandHeart,
  Headset,
  HardHat,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Timer,
  Truck,
  Warehouse,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const tickerItems = [
  "Full Truck Load",
  "Part Truck Load",
  "Domestic Cargo",
  "Commercial Goods",
  "Industrial Transport",
  "Door-to-Door Delivery",
];

export const tickerItemsAlt = [
  "Transparent Quotations",
  "Right Vehicle, Every Load",
  "Careful Handling",
  "Planned Routes",
  "Clear Updates",
  "Responsive Support",
];

/** Homepage "Why businesses choose us" — capability statements, not statistics. */
export const advantages: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Careful Handling", text: "Loads are secured properly so goods arrive the way they left." },
  { icon: Truck, title: "Right Vehicle, Every Time", text: "We match vehicle size and body type to your cargo — no over-paying." },
  { icon: CalendarCheck2, title: "Schedule-Led Planning", text: "Pickups and deliveries planned around your production and sales." },
  { icon: BadgeIndianRupee, title: "Transparent Quotations", text: "A clear breakdown upfront, so the invoice holds no surprises." },
];

/** "Why We Stand Apart" — six pillars. */
export const pillars: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: BadgeIndianRupee, title: "Competitive Pricing", text: "Fair, requirement-based rates — pay for what your shipment actually needs." },
  { icon: PackageCheck, title: "Safe Cargo Handling", text: "Secure loading, proper restraints and care at every hand-off." },
  { icon: Timer, title: "On-Schedule Delivery", text: "We respect your timelines and tell you early if anything changes." },
  { icon: Headset, title: "Responsive Support", text: "Reach a real person by phone or WhatsApp throughout the journey." },
  { icon: Zap, title: "Urgent Dispatches", text: "Time-critical load? Talk to us about priority pickup options." },
  { icon: HandHeart, title: "Peace of Mind", text: "One accountable partner from pickup to proof of delivery." },
];

/** "Solutions for Every Cargo" — expanding panels. */
export const cargoSolutions: { icon: LucideIcon; title: string; text: string; image: string; alt: string; href: string }[] = [
  {
    icon: Factory,
    title: "Industrial & Machinery",
    text: "Raw materials, components and equipment moved on load-appropriate vehicles.",
    image: "/images/distribution-centre-aerial.jpg",
    alt: "Aerial view of an industrial distribution centre",
    href: "/services/industrial-transportation",
  },
  {
    icon: ShoppingBag,
    title: "FMCG & Retail Stock",
    text: "Cartons and palletised consumer goods delivered to market on schedule.",
    image: "/images/warehouse-pallets.jpg",
    alt: "Palletised goods on warehouse racking",
    href: "/services/commercial-goods-transportation",
  },
  {
    icon: Warehouse,
    title: "Warehouse to Market",
    text: "Regular dispatches between warehouses, distributors and retail points.",
    image: "/images/warehouse-racks.jpg",
    alt: "Warehouse aisle lined with stocked racks",
    href: "/services/domestic-cargo-transportation",
  },
  {
    icon: HardHat,
    title: "Project & Site Cargo",
    text: "Planned deliveries to plants and project sites with site-access coordination.",
    image: "/images/truck-mountain-road.jpg",
    alt: "Truck travelling on a mountain highway",
    href: "/services/full-truck-load",
  },
  {
    icon: Building2,
    title: "Business Parcels",
    text: "Door-to-door delivery for smaller business consignments and part loads.",
    image: "/images/parcel-handover.jpg",
    alt: "Parcel handed over at a doorstep",
    href: "/services/door-to-door-cargo-delivery",
  },
];

/** SEO-rich content blocks. `**bold**` segments are rendered as <strong>. */
export const seoBlocks = [
  {
    title: "Full Truck Load & Part Load Transport",
    body: "Whether you need a **dedicated full truck load** for a high-volume dispatch or a cost-efficient **part load transport service** for smaller consignments, Shree Karni Cargo plans each movement around your cargo. We recommend the right vehicle, plan the route and keep you informed from loading to unloading — so you only pay for the capacity you need.",
  },
  {
    title: "Commercial & Industrial Goods Transportation",
    body: "From cartons of **FMCG and retail stock** to **industrial raw materials and machinery**, different cargo needs different handling. Our team coordinates **commercial goods transportation** and **industrial cargo transport** with secure loading, proper restraints and vehicles matched to weight and dimensions.",
  },
  {
    title: "Domestic Cargo Across Cities & States",
    body: "Our **domestic cargo transportation** service supports inter-city and inter-state movement for traders, manufacturers and distributors. Share your origin and destination and we will plan a **truck booking for goods** that fits your timelines, with guidance on invoices and e-way bill paperwork.",
  },
  {
    title: "Door-to-Door Cargo Delivery",
    body: "Skip the depot runs. With **door-to-door cargo delivery**, we collect from your premises and deliver to the consignee's address, with one point of contact for the whole journey. It's the simplest way to move business consignments when you don't have in-house logistics.",
  },
];

export const popularSearches = [
  { label: "Full truck load transport", href: "/services/full-truck-load" },
  { label: "Part load transport services", href: "/services/part-truck-load" },
  { label: "Truck booking for goods", href: "/pricing#quote" },
  { label: "Commercial goods transport", href: "/services/commercial-goods-transportation" },
  { label: "Industrial cargo transport", href: "/services/industrial-transportation" },
  { label: "Door to door cargo service", href: "/services/door-to-door-cargo-delivery" },
  { label: "Domestic cargo transportation", href: "/services/domestic-cargo-transportation" },
  { label: "Transport company near me", href: "/contact" },
];

/** PLACEHOLDER reviews — replace with genuine, attributable reviews. */
export const homeReviews = {
  featured: {
    quote:
      "Replace this with your strongest genuine review — for example, how the team handled an urgent full-truck dispatch, kept you updated and delivered without damage.",
    name: "Customer Name",
    route: "City → City",
  },
  others: [
    { quote: "Replace with a genuine review about a part-load shipment and clear communication.", name: "Customer Name", route: "City → City" },
    { quote: "Replace with a genuine review about industrial cargo or careful handling.", name: "Customer Name", route: "City → City" },
    { quote: "Replace with a genuine review about transparent pricing and easy booking.", name: "Customer Name", route: "City → City" },
  ],
};

export const homeFaqs = [
  {
    q: "How is my cargo protected during transit?",
    a: "Goods are loaded and secured with suitable restraints, and we match the vehicle to your cargo to reduce movement in transit. If you need transit insurance, discuss it with our team when booking so we can advise on the options.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. Your quotation clearly states what is included — such as freight, tolls or loading — so you know the cost before you book.",
  },
  {
    q: "How long does a typical shipment take?",
    a: "Transit time depends on distance, route and vehicle type. We share an expected timeline with your quote and keep you informed during the journey.",
  },
  {
    q: "Should I choose Full Truck Load or Part Truck Load?",
    a: "FTL suits larger, time-sensitive or fragile consignments that need a dedicated vehicle. PTL is more economical for smaller loads that can share space. Tell us your cargo details and we'll recommend the better fit.",
  },
  {
    q: "What documents do I need?",
    a: "Typically an invoice and an e-way bill where applicable, plus any cargo-specific documents. Our team will guide you before pickup.",
  },
  {
    q: "What if something goes wrong during delivery?",
    a: "You'll have a single point of contact throughout. If there's any issue, we'll communicate it promptly and work with you on a resolution.",
  },
];
