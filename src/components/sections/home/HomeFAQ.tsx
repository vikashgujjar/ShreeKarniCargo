import { Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { FAQList } from "@/components/sections/FAQ";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { homeFaqs } from "@/lib/home";
import { JsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function HomeFAQ() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container className="max-w-4xl">
        <SectionHeading
          align="center"
          eyebrow="FAQs"
          title={
            <>
              Frequently Asked <span className="text-orange">Questions.</span>
            </>
          }
          description="Everything you need to know before booking your shipment."
        />
        <Reveal className="mt-12">
          <FAQList items={homeFaqs} />
        </Reveal>
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[1.25rem] border border-line bg-mint p-5 sm:flex-row sm:items-center sm:px-7">
          <p className="font-medium text-navy">Still have questions? Our team is happy to help.</p>
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[var(--radius-control)] bg-navy px-5 font-display text-sm font-bold text-white transition-colors hover:bg-orange"
          >
            <Phone aria-hidden className="size-4" /> Call {siteConfig.contact.phoneDisplay}
          </a>
        </div>
      </Container>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}
