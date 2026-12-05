import {
  CalendarClock,
  CheckCircle2,
  Clock,
  Container as ContainerIcon,
  Forklift,
  MapPinned,
  Package,
  Phone,
  Receipt,
  Route,
  ShieldCheck,
  Weight,
} from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FAQSection } from "@/components/sections/FAQ";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { ButtonLink, Container, Eyebrow, Section, SectionHeading } from "@/components/ui/primitives";
import { pricingFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Pricing & Free Quote",
  description:
    "Transparent, requirement-based transport pricing. Learn what affects cargo transportation costs and request a free quote from Shree Karni Cargo.",
  path: "/pricing",
});

const factors = [
  { icon: Route, title: "Distance & Route", text: "Total distance, road conditions, tolls and the lane your cargo travels on." },
  { icon: Weight, title: "Weight & Volume", text: "How heavy your cargo is and how much space it occupies in the vehicle." },
  { icon: ContainerIcon, title: "Vehicle Type", text: "The size and body type of vehicle needed — open, closed, trailer and more." },
  { icon: Package, title: "Nature of Cargo", text: "Fragile, high-value, oversized or special-handling goods need extra care." },
  { icon: CalendarClock, title: "Timelines", text: "Urgent or time-specific pickups and deliveries can affect planning and cost." },
  { icon: Forklift, title: "Loading & Access", text: "Loading/unloading requirements and site access at pickup and delivery points." },
];

const shareList = [
  "Pickup and delivery locations (with PIN codes if possible)",
  "Type of goods and how they are packed",
  "Approximate weight and dimensions",
  "Number of packages or pallets",
  "Preferred pickup date and delivery deadline",
  "Any special handling or access requirements",
];

const considerations = [
  "Longer distances may involve multi-day transit — plan dispatches accordingly.",
  "Remote or restricted-access locations may require smaller vehicles.",
  "City entry timings and restrictions can affect delivery windows.",
  "Return loads and recurring routes may allow for more efficient planning.",
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Fair, Transparent Pricing — Built Around Your Shipment"
        description="No two consignments are the same, so we don't believe in one-size-fits-all rate cards. Share your requirements and get a clear, tailored quotation."
        image="/images/warehouse-pallets.jpg"
        imageAlt="Palletised goods stacked on warehouse racking"
        crumbs={[{ label: "Pricing" }]}
      >
        <ButtonLink href="#quote" size="lg" arrow>
          Request a Free Quote
        </ButtonLink>
      </PageHero>

      {/* Pricing factors */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="How Pricing Works"
            title="What Affects Transportation Costs"
            description="Your quotation is calculated from the real details of your shipment. These are the main factors we consider."
          />
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {factors.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title} className="group bg-white p-8 transition-colors hover:bg-surface">
                <span className="grid size-12 place-items-center rounded-xl bg-mint text-navy transition-colors group-hover:bg-navy group-hover:text-orange">
                  <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Requirements + considerations */}
      <Section tone="surface">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full rounded-[1.25rem] border border-line bg-white p-8 sm:p-10">
            <Eyebrow>Cargo Requirements</Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">What to Share for an Accurate Quote</h2>
            <ul className="mt-8 space-y-4">
              {shareList.map((t) => (
                <li key={t} className="flex gap-3 text-ink/80">
                  <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-orange" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="relative h-full overflow-hidden rounded-[1.25rem] bg-navy p-8 text-white sm:p-10">
            <div aria-hidden className="bg-grid-dark absolute inset-0" />
            <div className="relative">
              <Eyebrow light>Distance & Delivery</Eyebrow>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">Things Worth Considering</h2>
              <ul className="mt-8 space-y-5">
                {considerations.map((t) => (
                  <li key={t} className="flex gap-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-orange">
                      <MapPinned aria-hidden className="size-4" />
                    </span>
                    <span className="pt-1.5 text-white/80">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Quote form */}
      <Section id="quote" className="scroll-mt-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Free Quotation</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Tell Us About Your Shipment
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Fill in the form and our team will review your requirements and get back to you with a tailored quotation.
            </p>
            <ul className="mt-8 space-y-5">
              {[
                { icon: Receipt, t: "Clear, itemised quotation" },
                { icon: ShieldCheck, t: "No obligation to book" },
                { icon: Clock, t: "Prompt response during working hours" },
              ].map(({ icon: Icon, t }) => (
                <li key={t} className="flex items-center gap-3 font-medium text-navy">
                  <span className="grid size-10 place-items-center rounded-lg bg-mint">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-[var(--radius-card)] border border-line bg-surface p-6">
              <p className="font-display font-bold text-navy">Prefer to talk?</p>
              <div className="mt-4 space-y-3">
                <a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 text-ink/80 hover:text-orange-600">
                  <Phone aria-hidden className="size-4 text-orange" /> {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ink/80 hover:text-orange-600"
                >
                  <WhatsappIcon className="size-4 text-orange" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <QuoteForm />
          </Reveal>
        </Container>
      </Section>

      <FAQSection items={pricingFaqs} title="Pricing Questions, Answered" />
    </>
  );
}
