import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink, Container, Eyebrow, Section } from "@/components/ui/primitives";
import { advantages } from "@/lib/home";
import { siteConfig } from "@/lib/site";

export function Advantage() {
  const highlight = siteConfig.stats[1];
  return (
    <Section className="overflow-hidden">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Visual */}
        <Reveal className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div aria-hidden className="absolute -right-6 -top-6 h-3/4 w-3/4 rounded-[1.5rem] bg-mint" />
          <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.5rem] shadow-lift">
            <Image
              src="/images/warehouse-racks.jpg"
              alt="Warehouse racking stocked with goods ready for dispatch"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="font-display text-xl font-extrabold text-white">The {siteConfig.name} Advantage</p>
              <p className="mt-1 text-sm text-white/70">Planned properly. Handled carefully. Delivered reliably.</p>
            </div>
          </div>
          {/* Floating stat badge */}
          <div className="absolute -left-4 top-10 animate-float rounded-2xl bg-white p-5 shadow-lift sm:-left-8">
            <p className="font-display text-4xl font-extrabold text-orange">
              {highlight.value.toLocaleString("en-IN")}
              {highlight.suffix}
            </p>
            <p className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-navy">{highlight.label}</p>
            {siteConfig.statsArePlaceholders && <p className="mt-0.5 text-[0.65rem] text-muted">Placeholder figure</p>}
          </div>
          {/* Orange corner tab */}
          <div className="absolute -bottom-5 right-8 rounded-xl bg-orange px-5 py-3 font-display text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-lift">
            Transport · Logistics
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <Eyebrow>Our Advantage</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] text-navy sm:text-4xl lg:text-[2.9rem]">
              Why Businesses Choose <span className="text-orange">Shree Karni Cargo.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Four commitments that make every shipment smoother — from the first call to the final signature.
            </p>
          </Reveal>
          <Stagger className="mt-9 grid gap-4 sm:grid-cols-2">
            {advantages.map(({ icon: Icon, title, text }) => (
              <StaggerItem
                key={title}
                className="group rounded-[var(--radius-card)] border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-white hover:shadow-lift"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-mint text-navy transition-colors group-hover:bg-orange group-hover:text-white">
                  <Icon aria-hidden className="size-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 font-display font-bold text-navy">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.1}>
            <ButtonLink href="/contact" size="lg" className="mt-9" arrow>
              Book a Free Consultation
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
