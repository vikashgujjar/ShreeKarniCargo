export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string; // ISO
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: Block[];
};

export const blogCategories = [
  "Freight Basics",
  "Shipping Tips",
  "Supply Chain",
  "Compliance",
] as const;
export type BlogCategory = (typeof blogCategories)[number];

/**
 * Sample articles with general, educational logistics content.
 * Replace or extend with the company's own posts (a CMS can be plugged in
 * later by swapping these functions for data fetches).
 */
export const posts: Post[] = [
  {
    slug: "ftl-vs-ptl-choosing-the-right-option",
    title: "FTL vs PTL: How to Choose the Right Option for Your Shipment",
    excerpt:
      "Full Truck Load and Part Truck Load each have clear strengths. Here's a practical framework for deciding which one suits your cargo, budget and timelines.",
    category: "Freight Basics",
    date: "2026-11-18",
    image: "/images/truck-highway.jpg",
    imageAlt: "Truck driving on an open highway under a clear blue sky",
    featured: true,
    body: [
      {
        type: "p",
        text: "One of the first decisions in any road freight movement is whether to book a full vehicle or share one. Full Truck Load (FTL) reserves an entire truck for your consignment, while Part Truck Load (PTL) lets your goods share space with other shipments heading the same way. Neither is universally better — the right answer depends on your cargo.",
      },
      { type: "h2", text: "When FTL makes sense" },
      {
        type: "ul",
        items: [
          "Your goods fill most of a vehicle by volume or weight.",
          "The cargo is fragile, high-value or sensitive to repeated handling.",
          "You need the most direct route, with no consolidation stops.",
          "You want a single pickup and a single drop for simpler coordination.",
        ],
      },
      { type: "h2", text: "When PTL makes sense" },
      {
        type: "ul",
        items: [
          "Your consignment is too small to justify a full truck.",
          "You ship regularly in moderate volumes.",
          "Cost efficiency matters more than the fastest possible transit.",
          "Your goods are well packed and can be handled alongside other cargo.",
        ],
      },
      { type: "h2", text: "Questions to ask before you book" },
      {
        type: "p",
        text: "Start with the basics: how much space will your goods occupy, how quickly must they arrive, and how much handling can they tolerate? Then consider the route — some lanes have frequent shared movements, while others are better served by a dedicated vehicle.",
      },
      {
        type: "quote",
        text: "The cheapest option on paper isn't always the cheapest in practice. Damage, delays and re-handling all carry hidden costs.",
      },
      {
        type: "p",
        text: "If you're unsure, share your cargo details with your transport partner. A good partner will recommend the option that fits your shipment rather than simply the one that is easiest to sell.",
      },
    ],
  },
  {
    slug: "packing-cargo-for-road-transport",
    title: "How to Pack Cargo for Safe Road Transport",
    excerpt:
      "Good packing is the cheapest insurance you can buy. These practical steps help your goods arrive in the same condition they left.",
    category: "Shipping Tips",
    date: "2026-11-04",
    image: "/images/cargo-boxes.jpg",
    imageAlt: "Stacked cardboard cartons ready for dispatch",
    body: [
      {
        type: "p",
        text: "Road transport exposes cargo to vibration, braking forces, turns and temperature changes. Packaging that looks fine on the warehouse floor may not hold up over hundreds of kilometres. A little preparation goes a long way.",
      },
      { type: "h2", text: "Choose the right outer packaging" },
      {
        type: "p",
        text: "Use corrugated boxes rated for the weight they carry, and avoid reusing cartons that have lost their strength. For heavier or irregular items, consider wooden crates or custom packaging.",
      },
      { type: "h2", text: "Fill empty space" },
      {
        type: "p",
        text: "Movement inside a box causes most transit damage. Use cushioning material so contents cannot shift when the box is tilted or shaken.",
      },
      { type: "h2", text: "Palletise where possible" },
      {
        type: "ul",
        items: [
          "Stack heavier cartons at the bottom and lighter ones on top.",
          "Keep cartons within the pallet's edges — overhang weakens the stack.",
          "Stretch-wrap the full load and use corner boards for stability.",
          "Strap the load to the pallet for heavier consignments.",
        ],
      },
      { type: "h2", text: "Label clearly" },
      {
        type: "p",
        text: "Every package should show the consignee's name, address and phone number, along with handling marks such as 'Fragile' or 'This Side Up' where relevant. Clear labels reduce mix-ups, especially in shared loads.",
      },
    ],
  },
  {
    slug: "eway-bill-basics-for-transporters",
    title: "E-Way Bill Basics Every Shipper Should Know",
    excerpt:
      "An overview of why e-way bills matter for road movement of goods in India and the details shippers typically need to have ready.",
    category: "Compliance",
    date: "2026-10-21",
    image: "/images/warehouse-aisle.jpg",
    imageAlt: "Long warehouse aisle lined with tall storage racks",
    body: [
      {
        type: "p",
        text: "For many consignments moved by road in India, an e-way bill is a required document under the GST framework. Having the right information ready before pickup helps avoid delays on the road.",
      },
      {
        type: "quote",
        text: "This article is general information only. Rules, thresholds and exemptions change — always confirm current requirements with a tax professional or official GST resources.",
      },
      { type: "h2", text: "Information you'll typically need" },
      {
        type: "ul",
        items: [
          "Invoice or delivery challan details",
          "GSTIN of supplier and recipient, where applicable",
          "Value and description of goods, with HSN codes",
          "Place of dispatch and place of delivery",
          "Transporter details and vehicle number",
        ],
      },
      { type: "h2", text: "Why accuracy matters" },
      {
        type: "p",
        text: "Mismatches between the e-way bill, invoice and the actual goods can lead to the vehicle being stopped for verification. Double-check quantities, values and vehicle details before the truck departs.",
      },
      { type: "h2", text: "Coordinate with your transporter" },
      {
        type: "p",
        text: "Share documents with your transport partner in advance, and let them know if the vehicle changes mid-route. Clear coordination keeps paperwork aligned with the movement.",
      },
    ],
  },
  {
    slug: "reducing-transportation-costs",
    title: "7 Practical Ways to Reduce Your Transportation Costs",
    excerpt:
      "Transportation is often one of the largest logistics expenses. These operational habits can help you spend less without compromising reliability.",
    category: "Supply Chain",
    date: "2026-10-07",
    image: "/images/warehouse-racks.jpg",
    imageAlt: "Warehouse racks holding palletised goods",
    body: [
      {
        type: "p",
        text: "Freight costs are shaped by distance, vehicle type, load utilisation and timing. While you can't change the distance between two cities, you can influence almost everything else.",
      },
      { type: "h2", text: "1. Plan ahead" },
      { type: "p", text: "Last-minute bookings limit your options. Sharing forecasts with your transporter helps them plan capacity." },
      { type: "h2", text: "2. Improve load utilisation" },
      { type: "p", text: "Consolidate smaller dispatches where possible, and optimise how goods are stacked inside the vehicle." },
      { type: "h2", text: "3. Pick the right mode" },
      { type: "p", text: "Use PTL for smaller consignments and FTL when volumes justify a dedicated vehicle." },
      { type: "h2", text: "4. Reduce empty return trips" },
      { type: "p", text: "If you have regular inbound and outbound flows on the same lane, discuss them together with your transport partner." },
      { type: "h2", text: "5. Get the paperwork right" },
      { type: "p", text: "Documentation errors cause detentions and delays that quietly add cost." },
      { type: "h2", text: "6. Protect against damage" },
      { type: "p", text: "Better packaging costs less than replacements, returns and unhappy customers." },
      { type: "h2", text: "7. Build a long-term relationship" },
      { type: "p", text: "Consistent volumes and clear communication make it easier for a transporter to serve you efficiently." },
    ],
  },
  {
    slug: "choosing-a-reliable-transport-partner",
    title: "What to Look For in a Reliable Transport Partner",
    excerpt:
      "Price matters, but it isn't everything. Here are the qualities that separate a dependable logistics partner from a one-off vendor.",
    category: "Supply Chain",
    date: "2026-09-23",
    image: "/images/truck-dusk.jpg",
    imageAlt: "Truck parked on an open lot at dusk",
    body: [
      {
        type: "p",
        text: "Your transport partner becomes an extension of your business. When they deliver on time, your customers notice. When they don't, your customers notice that too.",
      },
      { type: "h2", text: "Clear, honest communication" },
      { type: "p", text: "Look for a partner who keeps you informed proactively and tells you early when something changes." },
      { type: "h2", text: "Transparent quotations" },
      { type: "p", text: "A good quote explains what is included, so there are no surprises when the invoice arrives." },
      { type: "h2", text: "The right vehicle for the job" },
      { type: "p", text: "Your partner should understand your cargo and recommend vehicles that suit it." },
      { type: "h2", text: "Responsiveness" },
      { type: "p", text: "When you call with a question, you should reach someone who can help." },
      {
        type: "quote",
        text: "Reliability is built over many deliveries — not promised in a single sales conversation.",
      },
    ],
  },
  {
    slug: "door-to-door-delivery-explained",
    title: "Door-to-Door Cargo Delivery, Explained",
    excerpt:
      "What door-to-door delivery includes, how it differs from depot-based shipping, and when it's worth choosing.",
    category: "Freight Basics",
    date: "2026-09-09",
    image: "/images/parcel-handover.jpg",
    imageAlt: "Parcel being handed over at a doorstep",
    body: [
      {
        type: "p",
        text: "In door-to-door delivery, the transporter collects goods from the sender's premises and delivers them to the receiver's address. Compare that with depot-to-depot shipping, where the sender drops goods at a hub and the receiver collects them from another.",
      },
      { type: "h2", text: "What's usually included" },
      {
        type: "ul",
        items: [
          "Pickup from the sender's location",
          "Line-haul transportation between cities",
          "Final delivery to the receiver's address",
          "Coordination with both parties",
        ],
      },
      { type: "h2", text: "When it's worth it" },
      {
        type: "p",
        text: "Door-to-door delivery is valuable when you don't have staff or vehicles to handle first and last-mile movement, or when convenience for the receiver matters.",
      },
      { type: "h2", text: "Tips for a smooth delivery" },
      {
        type: "ul",
        items: [
          "Share accurate addresses with landmarks",
          "Provide a reachable phone number for the receiver",
          "Mention access restrictions, such as narrow lanes or loading-dock timings",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function readingTime(post: Post) {
  const words = post.body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const sortedPosts = () =>
  [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
