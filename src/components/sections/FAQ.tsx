import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { JsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Item = { q: string; a: string };

/** Accessible accordion built on native <details> — no client JS needed. */
export function FAQList({ items, className }: { items: Item[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-white", className)}>
      {items.map((item, i) => (
        <details key={item.q} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-display text-[1.02rem] font-bold text-navy transition-colors hover:text-orange-600 sm:px-7 [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint text-navy transition-all duration-300 group-open:rotate-45 group-open:bg-orange group-open:text-white">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="-mt-1 px-6 pb-6 leading-relaxed text-muted sm:px-7">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FAQSection({
  items,
  title = "Frequently Asked Questions",
  description = "Quick answers to the questions we hear most often. Can't find what you're looking for? Get in touch.",
  tone = "surface",
  aside,
}: {
  items: Item[];
  title?: string;
  description?: string;
  tone?: "white" | "surface";
  aside?: ReactNode;
}) {
  return (
    <Section tone={tone}>
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title={title} description={description} />
          {aside}
        </div>
        <FAQList items={items} className="lg:col-span-8" />
      </Container>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </Section>
  );
}
