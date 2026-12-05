import { Quote, Star } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Badge, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <Section tone="surface">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Testimonials"
          title="What Our Customers Say"
          description="Feedback from the businesses we work with."
        />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <StaggerItem key={i}>
              <figure className="relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-8 transition-shadow duration-300 hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <Quote aria-hidden className="size-9 fill-orange/15 text-orange" />
                  {/* Remove this badge once genuine reviews are added in src/lib/content.ts */}
                  <Badge tone="mint">Sample — replace</Badge>
                </div>
                <div className="mt-6 flex gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="size-4 fill-orange text-orange" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink/75">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3.5 border-t border-line pt-6">
                  <span className="grid size-11 place-items-center rounded-full bg-navy font-display text-sm font-bold text-white">
                    {t.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-navy">{t.name}</span>
                    <span className="block text-sm text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
