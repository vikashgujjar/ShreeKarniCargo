import type { IconName } from "@/lib/icons";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: IconName;
  badge?: string;
  summary: string;
  image: string;
  imageAlt: string;
  intro: string[];
  idealFor: string[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "full-truck-load",
    title: "Full Truck Load (FTL)",
    shortTitle: "Full Truck Load",
    icon: "truck",
    badge: "Dedicated",
    summary:
      "A dedicated vehicle for your consignment alone — direct movement from pickup to destination with no shared space.",
    image: "/images/truck-road-sunrise.jpg",
    imageAlt: "Heavy truck hauling a full load along an open highway at sunrise",
    intro: [
      "Full Truck Load transportation gives your shipment an entire vehicle. Your cargo is loaded once, travels directly to its destination and is unloaded only when it arrives — with no intermediate stops for other customers' goods.",
      "It is the natural choice when you have enough volume to fill a truck, when your goods are sensitive to repeated handling, or when you simply need the most direct route between two points.",
    ],
    idealFor: [
      "High-volume consignments",
      "Fragile or high-value goods",
      "Time-sensitive dispatches",
      "Manufacturers and distributors",
    ],
    benefits: [
      { title: "Direct movement", text: "Point-to-point transit with no consolidation stops along the way." },
      { title: "Minimal handling", text: "Loaded once and unloaded once, reducing the risk of damage." },
      { title: "Dedicated capacity", text: "The full vehicle is reserved for your consignment." },
      { title: "Predictable planning", text: "Simpler scheduling with a single pickup and a single drop." },
    ],
    process: [
      { title: "Share requirements", text: "Tell us the route, cargo type, weight and preferred dates." },
      { title: "Vehicle matching", text: "We recommend a suitable vehicle type for your load." },
      { title: "Loading & dispatch", text: "Your cargo is loaded and the truck departs on the agreed schedule." },
      { title: "Direct delivery", text: "The vehicle travels straight to the destination for unloading." },
    ],
    faqs: [
      {
        q: "When should I choose FTL over PTL?",
        a: "FTL usually makes sense when your goods occupy most of a vehicle, are fragile, or need to move directly without stops. For smaller volumes, Part Truck Load can be more economical.",
      },
      {
        q: "Can you suggest the right vehicle size?",
        a: "Yes. Share the cargo type, approximate weight and dimensions, and we will recommend an appropriate vehicle for your load.",
      },
      {
        q: "How is FTL pricing calculated?",
        a: "Pricing depends on distance, vehicle type, cargo characteristics, loading requirements and timelines. Request a quote with your details for an accurate estimate.",
      },
    ],
  },
  {
    slug: "part-truck-load",
    title: "Part Truck Load (PTL)",
    shortTitle: "Part Truck Load",
    icon: "boxes",
    badge: "Cost-Efficient",
    summary:
      "Pay only for the space your cargo uses. Ideal for smaller consignments that don't need a full vehicle.",
    image: "/images/warehouse-parcels.jpg",
    imageAlt: "Sorted parcels and cartons arranged in a busy logistics facility",
    intro: [
      "Part Truck Load lets your consignment share vehicle space with other compatible shipments travelling in the same direction. You pay for the capacity you use, rather than an entire truck.",
      "It is a practical, economical option for businesses that ship regularly in moderate volumes and want dependable movement without the cost of a dedicated vehicle.",
    ],
    idealFor: [
      "Small and medium consignments",
      "Regular, recurring dispatches",
      "Growing businesses",
      "Cost-conscious shipping",
    ],
    benefits: [
      { title: "Lower cost", text: "Share vehicle capacity and pay only for the space you need." },
      { title: "Flexible volumes", text: "Ship what you have, when you have it — no minimum truckload." },
      { title: "Regular movement", text: "A good fit for recurring dispatches on common routes." },
      { title: "Efficient use of capacity", text: "Consolidated loads make better use of every trip." },
    ],
    process: [
      { title: "Share consignment details", text: "Provide weight, dimensions, pickup and delivery points." },
      { title: "Load planning", text: "Your cargo is planned alongside compatible consignments." },
      { title: "Pickup & consolidation", text: "Goods are collected, secured and loaded safely." },
      { title: "Delivery", text: "Your consignment is delivered to the destination address." },
    ],
    faqs: [
      {
        q: "Is PTL slower than FTL?",
        a: "PTL can involve additional stops because the vehicle carries multiple consignments. If timing is critical, discuss your deadline with us and we will advise whether FTL is a better fit.",
      },
      {
        q: "How should goods be packed for PTL?",
        a: "Because goods share a vehicle, sturdy packaging, clear labelling and secure palletisation where possible help protect your consignment in transit.",
      },
      {
        q: "What is the minimum load for PTL?",
        a: "Requirements vary by route and cargo type. Share your consignment details and we will confirm what is possible.",
      },
    ],
  },
  {
    slug: "domestic-cargo-transportation",
    title: "Domestic Cargo Transportation",
    shortTitle: "Domestic Cargo",
    icon: "route",
    badge: "Road Freight",
    summary:
      "Dependable road freight for moving goods between cities and states, planned around your schedule.",
    image: "/images/truck-mountain-road.jpg",
    imageAlt: "Cargo truck travelling on a winding highway through hilly terrain",
    intro: [
      "Domestic cargo transportation covers the movement of goods by road between cities, industrial areas and states. It is the backbone of everyday trade — moving raw materials to factories and finished goods to markets.",
      "We plan each movement around your cargo, your route and your timelines, and keep you informed from pickup to delivery.",
    ],
    idealFor: [
      "Inter-city and inter-state movement",
      "Traders and wholesalers",
      "Manufacturing supply chains",
      "Distribution to retail points",
    ],
    benefits: [
      { title: "Route planning", text: "Movements planned around distance, roads and delivery windows." },
      { title: "Flexible vehicle options", text: "Vehicle choice matched to the size and nature of your cargo." },
      { title: "Clear communication", text: "Updates at key stages so you can plan ahead." },
      { title: "Documentation support", text: "Guidance on the paperwork needed for your consignment." },
    ],
    process: [
      { title: "Enquiry", text: "Share origin, destination, cargo details and timelines." },
      { title: "Quotation", text: "Receive a quote based on your exact requirements." },
      { title: "Pickup", text: "Cargo is collected and loaded on the agreed date." },
      { title: "Transit & delivery", text: "Goods move by road and are delivered to the consignee." },
    ],
    faqs: [
      {
        q: "Which routes do you cover?",
        a: "Please contact us with your origin and destination — we will confirm availability for your specific route.",
      },
      {
        q: "What documents are needed for domestic transport?",
        a: "Typically an invoice and applicable e-way bill, along with any cargo-specific documents. We can guide you on what your consignment requires.",
      },
      {
        q: "Can you handle recurring shipments?",
        a: "Yes. If you ship regularly, tell us your frequency and volumes so we can plan capacity accordingly.",
      },
    ],
  },
  {
    slug: "commercial-goods-transportation",
    title: "Commercial Goods Transportation",
    shortTitle: "Commercial Goods",
    icon: "package",
    summary:
      "Safe movement of retail, FMCG, consumer and trade goods — handled with care from loading to unloading.",
    image: "/images/warehouse-pallets.jpg",
    imageAlt: "Palletised commercial goods stacked on warehouse racking",
    intro: [
      "Commercial goods transportation supports retailers, distributors, traders and brands that need their products to reach the market in good condition and on schedule.",
      "From cartons of consumer goods to palletised stock, we focus on careful handling, secure loading and dependable delivery.",
    ],
    idealFor: [
      "Retail and FMCG distribution",
      "Wholesale and trading businesses",
      "E-commerce stock movement",
      "Consumer durables",
    ],
    benefits: [
      { title: "Careful handling", text: "Goods are loaded and secured to reduce movement in transit." },
      { title: "Schedule-focused", text: "Deliveries planned around your stock and market timelines." },
      { title: "Scalable capacity", text: "Options for both small dispatches and larger volumes." },
      { title: "Responsive support", text: "A point of contact for questions during the movement." },
    ],
    process: [
      { title: "Requirement review", text: "Understand the goods, packaging and delivery points." },
      { title: "Planning", text: "Choose the right vehicle and loading approach." },
      { title: "Secure loading", text: "Goods are loaded, secured and dispatched." },
      { title: "Delivery & handover", text: "Delivered to the consignee with proof of delivery." },
    ],
    faqs: [
      {
        q: "Do you transport palletised goods?",
        a: "Yes. Share pallet count, dimensions and weight so we can plan a suitable vehicle.",
      },
      {
        q: "Can deliveries be made to multiple locations?",
        a: "Multi-drop requirements can be discussed. Share the delivery points when requesting a quote.",
      },
      {
        q: "Is cargo insurance available?",
        a: "Please discuss insurance requirements with our team when you request a quote so we can advise on the options available.",
      },
    ],
  },
  {
    slug: "industrial-transportation",
    title: "Industrial Transportation",
    shortTitle: "Industrial",
    icon: "factory",
    badge: "Heavy Cargo",
    summary:
      "Transportation for machinery, raw materials and industrial equipment that demand the right vehicle and handling.",
    image: "/images/distribution-centre-aerial.jpg",
    imageAlt: "Aerial view of an industrial distribution centre with trucks at loading docks",
    intro: [
      "Industrial cargo often comes with specific requirements — weight, dimensions, loading equipment and handling. Industrial transportation is about matching those requirements with the right vehicle and the right plan.",
      "We work with manufacturers and industrial businesses to move raw materials, components, machinery and finished goods safely between plants, warehouses and project sites.",
    ],
    idealFor: [
      "Raw materials and components",
      "Machinery and equipment",
      "Plant-to-plant transfers",
      "Project and site deliveries",
    ],
    benefits: [
      { title: "Load-appropriate vehicles", text: "Vehicle selection based on weight and dimensions." },
      { title: "Planned handling", text: "Loading and unloading coordinated in advance." },
      { title: "Safety-first approach", text: "Proper securing of heavy and awkward loads." },
      { title: "Business continuity", text: "Supporting the steady flow of your operations." },
    ],
    process: [
      { title: "Technical brief", text: "Share weights, dimensions and site access details." },
      { title: "Vehicle & plan", text: "We propose the vehicle and handling approach." },
      { title: "Loading", text: "Cargo is loaded and secured with suitable restraints." },
      { title: "Site delivery", text: "Delivered to the plant, warehouse or project site." },
    ],
    faqs: [
      {
        q: "Can you move oversized cargo?",
        a: "Share the exact dimensions and weight. We will review the requirement and confirm the options available for your consignment.",
      },
      {
        q: "Who arranges loading equipment?",
        a: "This depends on the site and cargo. We will discuss loading and unloading arrangements as part of planning.",
      },
      {
        q: "Do you support recurring industrial movements?",
        a: "Yes. Regular plant-to-plant or supplier movements can be planned on a recurring basis.",
      },
    ],
  },
  {
    slug: "door-to-door-cargo-delivery",
    title: "Door-to-Door Cargo Delivery",
    shortTitle: "Door-to-Door",
    icon: "door",
    badge: "End-to-End",
    summary:
      "Pickup from your premises and delivery to the consignee's doorstep — one point of contact, end to end.",
    image: "/images/parcel-handover.jpg",
    imageAlt: "Courier handing a sealed cardboard parcel to a customer at the door",
    intro: [
      "Door-to-door cargo delivery takes the coordination off your plate. We collect from your premises and deliver directly to the receiver's address, so you don't have to manage multiple hand-offs.",
      "It is a convenient option for businesses and individuals who want a single partner responsible for the full journey.",
    ],
    idealFor: [
      "Businesses without in-house logistics",
      "Supplier-to-customer deliveries",
      "Office and commercial relocations",
      "Convenience-focused shipping",
    ],
    benefits: [
      { title: "Pickup at your premises", text: "No need to drop goods at a depot." },
      { title: "Single point of contact", text: "One team coordinating the whole journey." },
      { title: "Less coordination", text: "Fewer hand-offs for you to manage." },
      { title: "Delivery to the doorstep", text: "Goods handed over at the destination address." },
    ],
    process: [
      { title: "Book a pickup", text: "Share pickup and delivery addresses and cargo details." },
      { title: "Collection", text: "We collect the goods from your location." },
      { title: "Transit", text: "Cargo moves to the destination city by road." },
      { title: "Doorstep delivery", text: "Goods are delivered and handed over to the receiver." },
    ],
    faqs: [
      {
        q: "Do you pick up from residential addresses?",
        a: "Please share the pickup address when requesting a quote and we will confirm.",
      },
      {
        q: "Will the receiver be contacted before delivery?",
        a: "Share the receiver's contact details so delivery can be coordinated with them.",
      },
      {
        q: "Can I schedule a specific pickup date?",
        a: "Yes, share your preferred date and we will do our best to accommodate it.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
