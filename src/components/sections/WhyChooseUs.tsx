import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { whyChooseUs } from "@/lib/content";

/** Split layout: sticky heading on the left, a ruled feature grid on the right. */
export function WhyChooseUs({ tone = "white" }: { tone?: "white" | "surface" }) {
  return (
    <Section tone={tone}>
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Built on Reliability. Driven by Service."
              description="We know your cargo is more than freight — it's your inventory, your commitments and your reputation. Here's what you can expect when you work with us."
            />
            <ButtonLink href="/contact" variant="primary" className="mt-8" arrow>
              Talk to Our Team
            </ButtonLink>
          </div>
        </div>

        <Stagger className="grid overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:col-span-8 [&>*]:bg-white gap-px">
          {whyChooseUs.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title} className="group relative p-8 transition-colors duration-300 hover:bg-surface!">
              <span className="absolute right-7 top-7 font-display text-sm font-bold text-navy/15">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="grid size-12 place-items-center rounded-xl bg-orange-50 text-orange transition-all duration-300 group-hover:bg-orange group-hover:text-white">
                <Icon aria-hidden className="size-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
