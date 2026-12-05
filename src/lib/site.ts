/**
 * ============================================================
 *  SITE CONFIGURATION — single source of truth for company data
 * ============================================================
 *  Every value marked `PLACEHOLDER` must be replaced with real,
 *  verified company information before the site goes live.
 *  Nothing in this file should be treated as a factual claim
 *  until it has been confirmed by Shree Karni Cargo.
 */

export type RateCard = {
  vehicles: { key: string; name: string; spec: string; capacity: string; idealFor: string; scale: number }[];
  bands: { label: string; short: string; rates: Record<string, string | null> }[];
};

export const siteConfig = {
  name: "Shree Karni Cargo",
  shortName: "SKC",
  tagline: "Transport | Logistics | Supply Chain",
  description:
    "Shree Karni Cargo provides reliable road transportation and cargo solutions — Full Truck Load, Part Truck Load, commercial, industrial and door-to-door delivery for businesses.",

  /** Set NEXT_PUBLIC_SITE_URL in production, e.g. https://www.yourdomain.com */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  contact: {
    // PLACEHOLDER — replace with the real business phone number
    phoneDisplay: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    // PLACEHOLDER — WhatsApp number in international format, digits only
    whatsappNumber: "910000000000",
    // PLACEHOLDER — replace with the real business email
    email: "info@yourdomain.com",
    // PLACEHOLDER — replace with the registered office address
    addressLines: ["Office address line 1", "City, State, PIN code", "India"],
    // PLACEHOLDER — replace with actual working hours
    hours: "Mon – Sat, 9:00 AM – 7:00 PM",
    /**
     * Paste the Google Maps "Embed a map" iframe src here to show a live map.
     * Leave empty to display the styled map placeholder.
     */
    mapEmbedUrl: "",
  },

  // PLACEHOLDER — add real profile URLs; empty links are hidden automatically
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    x: "",
    youtube: "",
  },

  /**
   * Trust statistics shown on the homepage.
   * PLACEHOLDER figures — replace with verified numbers, then set
   * `statsArePlaceholders` to false to remove the on-page notice.
   */
  statsArePlaceholders: true,
  stats: [
    { value: 10, suffix: "+", label: "Years of Experience", note: "On the road, every day" },
    { value: 5000, suffix: "+", label: "Successful Deliveries", note: "Consignments delivered" },
    { value: 1000, suffix: "+", label: "Happy Customers", note: "Businesses served" },
    { value: 50, suffix: "+", label: "Service Locations", note: "Cities on our routes" },
  ],

  /**
   * Customer rating summary shown with testimonials.
   * PLACEHOLDER — replace with real figures (e.g. from Google reviews).
   */
  ratingsArePlaceholders: true,
  ratings: [
    { value: "4.9", label: "Average Rating" },
    { value: "1,000+", label: "Customers" },
    { value: "98%", label: "Would Recommend" },
  ],

  /**
   * Indicative freight rate card (homepage "Estimated Freight Charges").
   * Each cell is a price range string such as "₹8,000 – ₹15,000", or null to
   * show "Quote on request". Rows = distance bands, keys = vehicle classes.
   * PLACEHOLDER — all null until real rates are confirmed.
   */
  rateCard: {
    vehicles: [
      { key: "mini", name: "Mini Truck", spec: "Pickup / 8–9 ft", capacity: "Up to ~1.5 T", idealFor: "Small consignments & local runs", scale: 0.62 },
      { key: "lcv", name: "LCV", spec: "14–17 ft", capacity: "Up to ~4 T", idealFor: "Retail stock & part loads", scale: 0.76 },
      { key: "medium", name: "Medium Truck", spec: "19–24 ft", capacity: "Up to ~9 T", idealFor: "Distribution & bulk cartons", scale: 0.88 },
      { key: "heavy", name: "Heavy / Container", spec: "32 ft / Trailer", capacity: "Up to ~16 T+", idealFor: "Full loads & industrial cargo", scale: 1 },
    ],
    bands: [
      { label: "Up to 50 km", short: "≤ 50 km", rates: { mini: null, lcv: null, medium: null, heavy: null } },
      { label: "50 – 300 km", short: "50–300", rates: { mini: null, lcv: null, medium: null, heavy: null } },
      { label: "300 – 700 km", short: "300–700", rates: { mini: null, lcv: null, medium: null, heavy: null } },
      { label: "700 – 1200 km", short: "700–1200", rates: { mini: null, lcv: null, medium: null, heavy: null } },
      { label: "1200 km +", short: "1200+", rates: { mini: null, lcv: null, medium: null, heavy: null } },
    ],
  } as RateCard,

  /**
   * Cities shown in "Our Network Across India".
   * PLACEHOLDER — sample cities only; replace with confirmed routes, then set
   * `coverageIsPlaceholder` to false.
   */
  coverageIsPlaceholder: true,
  coverage: [
    { region: "North India", accent: "#082B50", cities: ["Delhi", "Gurugram", "Noida", "Jaipur", "Jodhpur", "Udaipur", "Lucknow", "Kanpur", "Chandigarh", "Ludhiana"] },
    { region: "West India", accent: "#FF6900", cities: ["Mumbai", "Pune", "Ahmedabad", "Surat", "Vadodara", "Rajkot", "Nashik", "Nagpur"] },
    { region: "South India", accent: "#14467B", cities: ["Bengaluru", "Chennai", "Hyderabad", "Kochi", "Coimbatore", "Visakhapatnam", "Mysuru"] },
    { region: "East & Central", accent: "#E85F00", cities: ["Kolkata", "Patna", "Bhopal", "Indore", "Raipur", "Ranchi", "Bhubaneswar", "Guwahati"] },
  ],

  /**
   * Set to true only once the business name, address and phone above are
   * real. This enables LocalBusiness structured data for search engines.
   */
  businessDetailsVerified: false,
} as const;

export const whatsappHref = (message = "Hello Shree Karni Cargo, I would like a transport quote.") =>
  `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
