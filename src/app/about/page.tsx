import Image from "next/image";
import { Ear, Eye, MessagesSquare, Route, Target, Truck } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ButtonLink, Container, Eyebrow, Section, SectionHeading } from "@/components/ui/primitives";
import { coreValues } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about Shree Karni Cargo — a transport and logistics company committed to reliable, transparent and customer-focused cargo transportation.",
  path: "/about",
});

const approach = [
  { icon: Ear, title: "Listen First", text: "We start by understanding your cargo, route, timelines and constraints." },
  { icon: Route, title: "Plan Properly", text: "We match the right service and vehicle to your shipment and schedule." },
  { icon: Truck, title: "Execute Carefully", text: "Cargo is loaded securely and moved with care from pickup to delivery." },
  { icon: MessagesSquare, title: "Communicate Clearly", text: "You're kept informed at key stages, with honest updates if plans change." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Driven by Commitment. Defined by Reliability."
        description={`${siteConfig.name} helps businesses move goods safely and on schedule — with care, clarity and confidence at every step.`}
        image="/images/truck-dusk.jpg"
        imageAlt="Cargo truck parked on an open lot at dusk"
        crumbs={[{ label: "About Us" }]}
      />

      {/* Company introduction */}
      <Section>
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="grid grid-cols-5 gap-4">
              <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-[1.25rem]">
                <Image
                  src="/images/warehouse-aisle.jpg"
                  alt="Warehouse aisle with high racking and stored goods"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-2 flex flex-col gap-4 pt-12">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem]">
                  <Image
                    src="/images/cargo-boxes.jpg"
                    alt="Cartons and packages ready for transport"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div className="rounded-[1.25rem] bg-orange p-5 text-white">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.12em]">Transport</p>
                  <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white/80">Logistics</p>
                  <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white/60">Supply Chain</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] text-navy sm:text-4xl">
              A Transport Partner That Treats Your Cargo Like Its Own
            </h2>
            {/* Replace with the company's real story, founding year and credentials once confirmed. */}
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/70">
              <p>
                {siteConfig.name} is a transport and logistics company providing road transportation and cargo
                solutions for businesses. We handle Full Truck Load and Part Truck Load movements, commercial and
                industrial goods, and door-to-door deliveries.
              </p>
              <p>
                Our focus is simple: understand what you need to move, plan it properly and deliver it reliably —
                while keeping you informed along the way.
              </p>
            </div>
            <ButtonLink href="/services" variant="navy" size="lg" className="mt-9" arrow>
              Explore Our Services
            </ButtonLink>
          </Reveal>
        </Container>
      </Section>

      {/* Mission & vision */}
      <Section tone="surface">
        <Container>
          <SectionHeading align="center" eyebrow="Mission & Vision" title="What Drives Us Forward" />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
            <StaggerItem className="relative h-full overflow-hidden rounded-[1.25rem] bg-navy p-10 text-white">
              <div aria-hidden className="bg-grid-dark absolute inset-0" />
              <span className="relative grid size-14 place-items-center rounded-xl bg-orange text-white">
                <Target aria-hidden className="size-7" />
              </span>
              <h3 className="relative mt-7 font-display text-2xl font-extrabold text-white">Our Mission</h3>
              <p className="relative mt-4 text-lg leading-relaxed text-white/75">
                To provide dependable, transparent and customer-focused transportation that helps businesses move
                their goods with confidence.
              </p>
            </StaggerItem>
            <StaggerItem className="relative h-full overflow-hidden rounded-[1.25rem] border border-line bg-white p-10">
              <span className="grid size-14 place-items-center rounded-xl bg-mint text-navy">
                <Eye aria-hidden className="size-7" />
              </span>
              <h3 className="mt-7 font-display text-2xl font-extrabold text-navy">Our Vision</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink/70">
                To be the transport partner businesses trust first — known for reliability, honest communication and
                long-term relationships.
              </p>
              <div aria-hidden className="road-dashes absolute inset-x-0 bottom-0" />
            </StaggerItem>
          </Stagger>
        </Container>
      </Section>

      {/* Core values */}
      <Section>
        <Container>
          <SectionHeading eyebrow="Core Values" title="The Principles Behind Every Delivery" />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map(({ icon: Icon, title, text }) => (
              <StaggerItem
                key={title}
                className="group h-full rounded-[var(--radius-card)] border border-line p-7 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lift"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-mint text-navy transition-colors group-hover:bg-orange group-hover:text-white">
                  <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <WhyChooseUs tone="surface" />

      <Process
        steps={approach}
        eyebrow="Our Approach"
        title="How We Work With You"
        description="A consistent way of working that keeps your shipments predictable and your team informed."
      />

      <CTABanner title="Let's Move Your Business Forward" text="Tell us about your cargo and we'll recommend the right solution." />
    </>
  );
}
