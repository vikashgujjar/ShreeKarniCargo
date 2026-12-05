import {
  BadgeCheck,
  ClipboardList,
  Clock,
  Handshake,
  Headset,
  MessageSquareText,
  PackageCheck,
  ShieldCheck,
  Shuffle,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Feature = { icon: LucideIcon; title: string; text: string };

export const whyChooseUs: Feature[] = [
  {
    icon: ShieldCheck,
    title: "Reliable Transportation",
    text: "Consistent, dependable movement of your goods — planned properly and handled with care.",
  },
  {
    icon: Clock,
    title: "Timely Deliveries",
    text: "Schedules built around your deadlines, with proactive updates if anything changes.",
  },
  {
    icon: Headset,
    title: "Professional Support",
    text: "A responsive team that understands cargo and answers your questions clearly.",
  },
  {
    icon: Shuffle,
    title: "Flexible Cargo Solutions",
    text: "From part loads to full trucks, we match the solution to your shipment.",
  },
  {
    icon: MessageSquareText,
    title: "Transparent Communication",
    text: "Clear quotations and honest updates — no surprises from pickup to delivery.",
  },
  {
    icon: Users,
    title: "Customer-Focused Service",
    text: "We listen first, then recommend what genuinely works for your business.",
  },
];

export const processSteps = [
  {
    icon: ClipboardList,
    title: "Request a Quote",
    text: "Share your pickup, delivery and cargo details through our quick form or a call.",
  },
  {
    icon: BadgeCheck,
    title: "Confirm Your Booking",
    text: "Review the quotation, confirm the schedule and the vehicle for your load.",
  },
  {
    icon: Truck,
    title: "Cargo Pickup",
    text: "Your goods are collected, loaded securely and dispatched on time.",
  },
  {
    icon: PackageCheck,
    title: "Safe Delivery",
    text: "Cargo reaches the destination and is handed over to the receiver.",
  },
];

/**
 * PLACEHOLDER testimonials — these are illustrative samples only.
 * Replace with genuine, attributable customer reviews before launch.
 */
export const testimonials = [
  {
    quote:
      "Replace this with a genuine review from a customer — for example, how the team handled a time-sensitive consignment.",
    name: "Customer Name",
    role: "Designation, Company",
  },
  {
    quote:
      "Replace this with a genuine review that speaks to communication, transparency or ease of booking.",
    name: "Customer Name",
    role: "Designation, Company",
  },
  {
    quote:
      "Replace this with a genuine review describing a long-term working relationship and dependable service.",
    name: "Customer Name",
    role: "Designation, Company",
  },
];

export const coreValues: Feature[] = [
  { icon: Handshake, title: "Integrity", text: "We say what we'll do, and do what we say." },
  { icon: ShieldCheck, title: "Responsibility", text: "We treat every consignment as if it were our own." },
  { icon: Clock, title: "Commitment", text: "We respect your schedules and your customers' expectations." },
  { icon: Users, title: "Partnership", text: "We build long-term relationships, not one-off transactions." },
];

export const generalFaqs = [
  {
    q: "How do I request a transport quote?",
    a: "Use the quote form on our Pricing page, call us, or message us on WhatsApp with your pickup location, delivery location, cargo type and approximate weight.",
  },
  {
    q: "What information do you need for an accurate quote?",
    a: "Pickup and delivery locations, cargo type, approximate weight and dimensions, preferred vehicle (if known) and your timeline. The more detail you share, the more accurate the quote.",
  },
  {
    q: "Do you offer both Full Truck Load and Part Truck Load?",
    a: "Yes. We offer FTL for dedicated vehicle movements and PTL for smaller consignments that share vehicle space.",
  },
  {
    q: "Which locations do you serve?",
    a: "Share your origin and destination with us and our team will confirm availability for your specific route.",
  },
  {
    q: "What documents are required for shipping goods?",
    a: "Typically an invoice and an e-way bill where applicable, along with any cargo-specific documents. Our team can guide you on what your consignment needs.",
  },
];

export const pricingFaqs = [
  {
    q: "Why don't you publish fixed prices?",
    a: "Every consignment is different. Distance, vehicle type, cargo weight and volume, handling needs and timelines all affect the cost, so we quote based on your exact requirements.",
  },
  {
    q: "How quickly will I receive a quote?",
    a: "Our team reviews each request and responds as soon as possible during working hours. For urgent requirements, call or message us on WhatsApp.",
  },
  {
    q: "Is the quotation binding?",
    a: "A quotation is based on the details you share. If the cargo, route or schedule changes, the quote may need to be revised — we'll always discuss this with you first.",
  },
  {
    q: "Are taxes and tolls included?",
    a: "Each quotation clearly states what is included. If you have questions about any component, our team will explain it.",
  },
];
