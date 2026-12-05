import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { processSteps } from "@/lib/content";

/** Horizontal timeline on desktop, vertical timeline on mobile. */
export function Process({
  tone = "white",
  steps = processSteps,
  eyebrow = "How It Works",
  title = "From Enquiry to Delivery in Four Simple Steps",
  description = "A straightforward process designed to save you time — with clear communication at every stage.",
}: {
  tone?: "white" | "surface";
  steps?: { icon?: (typeof processSteps)[number]["icon"]; title: string; text: string }[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <Section tone={tone}>
      <Container>
        <SectionHeading align="center" eyebrow={eyebrow} title={title} description={description} />

        <div className="relative mt-16">
          {/* Desktop connector: dashed route */}
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden lg:block">
            <svg className="h-1 w-full" preserveAspectRatio="none" viewBox="0 0 100 2">
              <line
                x1="0"
                y1="1"
                x2="100"
                y2="1"
                stroke="var(--color-orange)"
                strokeWidth="2"
                strokeDasharray="3 3"
                vectorEffect="non-scaling-stroke"
                className="animate-dash"
              />
            </svg>
          </div>
          {/* Mobile connector */}
          <div aria-hidden className="absolute bottom-8 left-8 top-8 w-0.5 border-l-2 border-dashed border-orange/50 lg:hidden" />

          <Stagger stagger={0.12} className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={step.title} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
                  <div className={`relative z-10 grid size-16 shrink-0 place-items-center rounded-2xl bg-navy font-display text-lg font-extrabold text-white shadow-lift ring-8 ${tone === "surface" ? "ring-surface" : "ring-white"}`}>
                    {Icon ? <Icon aria-hidden className="size-7 text-orange" strokeWidth={1.8} /> : String(i + 1).padStart(2, "0")}
                    <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-orange font-display text-[0.7rem] font-bold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="pt-1 lg:pt-4">
                    <h3 className="font-display text-lg font-bold text-navy">{step.title}</h3>
                    <p className="mt-2 max-w-xs leading-relaxed text-muted lg:mx-auto">{step.text}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
