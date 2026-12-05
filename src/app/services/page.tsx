import { CalendarCheck, FileCheck2, PackageSearch, Scale } from "lucide-react";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQSection } from "@/components/sections/FAQ";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { generalFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Transportation & Cargo Services",
  description:
    "Explore Shree Karni Cargo's transport services — Full Truck Load, Part Truck Load, domestic cargo, commercial goods, industrial transportation and door-to-door delivery.",
  path: "/services",
});

const benefits = [
  { icon: PackageSearch, title: "Right-fit recommendations", text: "We suggest the service and vehicle that suit your cargo — not the other way round." },
  { icon: Scale, title: "Options for every volume", text: "From a few packages to full truckloads, with flexible choices in between." },
  { icon: CalendarCheck, title: "Schedule-led planning", text: "Pickups and deliveries planned around your production and sales timelines." },
  { icon: FileCheck2, title: "Documentation guidance", text: "Help understanding the paperwork your consignment needs before it moves." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Transportation Services Designed Around Your Cargo"
        description="Dependable road transportation for businesses of every size — choose the service that fits your shipment, route and schedule."
        image="/images/truck-road-sunrise.jpg"
        imageAlt="Truck hauling cargo along a highway at sunrise"
        crumbs={[{ label: "Services" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/pricing#quote" size="lg" arrow>
            Get a Free Quote
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="ghost-light">
            Talk to Us
          </ButtonLink>
        </div>
      </PageHero>

      {/* Intro + grid */}
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                eyebrow="What We Offer"
                title="One Partner for Every Kind of Road Freight"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-muted">
                Every business moves different goods, in different volumes, on different schedules. Our services are
                structured so you can pick exactly what you need — and talk to a real person when you&apos;re not sure.
              </p>
            </Reveal>
          </div>
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <ServiceCard service={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Benefits band */}
      <Section tone="mint" className="py-16 sm:py-20 lg:py-20">
        <Container>
          <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title} className="flex flex-col gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-white text-orange shadow-card">
                  <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                </span>
                <h3 className="font-display text-lg font-bold text-navy">{title}</h3>
                <p className="-mt-1 leading-relaxed text-ink/65">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Process />
      <FAQSection items={generalFaqs} />
      <CTABanner />
    </>
  );
}
