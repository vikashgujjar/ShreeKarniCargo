import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FAQSection } from "@/components/sections/FAQ";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { generalFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Shree Karni Cargo for transport quotations, service enquiries and shipment support. Call, email or message us on WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  const cards = [
    { icon: Phone, title: "Call Us", lines: [contact.phoneDisplay], href: contact.phoneHref, cta: "Call now" },
    { icon: Mail, title: "Email Us", lines: [contact.email], href: `mailto:${contact.email}`, cta: "Send an email" },
    { icon: MapPin, title: "Visit Our Office", lines: contact.addressLines, href: undefined, cta: undefined },
    { icon: Clock, title: "Working Hours", lines: [contact.hours], href: undefined, cta: undefined },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk About Your Next Shipment"
        description="Questions, quotations or support — our team is here to help. Reach out by phone, email, WhatsApp or the form below."
        image="/images/truck-mountain-road.jpg"
        imageAlt="Cargo truck travelling along a mountain highway"
        crumbs={[{ label: "Contact" }]}
      />

      {/* Contact cards */}
      <section className="relative z-10 -mt-px bg-surface pb-4 pt-14">
        <Container>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ icon: Icon, title, lines, href, cta }) => (
              <StaggerItem key={title} className="h-full">
                <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-shadow hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-xl bg-mint text-navy">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h2 className="mt-5 font-display text-lg font-bold text-navy">{title}</h2>
                  <div className="mt-2 flex-1 text-[0.95rem] text-muted">
                    {lines.map((l) => (
                      <p key={l} className="break-words">
                        {l}
                      </p>
                    ))}
                  </div>
                  {href && cta && (
                    <a href={href} className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-orange-600">
                      {cta}
                      <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Form + map */}
      <Section tone="surface" className="pt-12 sm:pt-14 lg:pt-16">
        <Container className="grid gap-6 lg:grid-cols-12">
          <Reveal className="rounded-[1.25rem] border border-line bg-white p-6 sm:p-10 lg:col-span-7">
            <Eyebrow>Send a Message</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-navy">How Can We Help?</h2>
            <p className="mt-3 text-muted">Fill in the form and we&apos;ll get back to you as soon as possible.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.1} className="relative min-h-[320px] flex-1 overflow-hidden rounded-[1.25rem] border border-line bg-white">
              {contact.mapEmbedUrl ? (
                <iframe
                  src={contact.mapEmbedUrl}
                  title={`${siteConfig.name} office location on Google Maps`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-mint p-8 text-center">
                  {/* Stylised map placeholder */}
                  <svg aria-hidden className="absolute inset-0 size-full text-navy/10" preserveAspectRatio="none" viewBox="0 0 400 400">
                    <path d="M0 120 C 120 100, 160 220, 400 180" stroke="currentColor" strokeWidth="14" fill="none" />
                    <path d="M120 0 C 140 140, 260 220, 230 400" stroke="currentColor" strokeWidth="10" fill="none" />
                    <path d="M0 300 C 160 280, 260 330, 400 300" stroke="currentColor" strokeWidth="6" fill="none" />
                    <path d="M0 120 C 120 100, 160 220, 400 180" stroke="#FF6900" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="8 8" fill="none" />
                  </svg>
                  <div className="relative">
                    <span className="mx-auto grid size-14 place-items-center rounded-full bg-orange text-white shadow-lift">
                      <MapPin aria-hidden className="size-7" />
                    </span>
                    <p className="mt-4 font-display text-lg font-bold text-navy">Office Location</p>
                    <p className="mt-1 text-sm text-ink/60">Google Map will appear here once the office address is added.</p>
                  </div>
                </div>
              )}
            </Reveal>

            <Reveal delay={0.15}>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-[1.25rem] bg-navy p-6 text-white transition-transform hover:-translate-y-1"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#25D366] text-white">
                  <WhatsappIcon className="size-7" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-extrabold">Enquire on WhatsApp</span>
                  <span className="block text-sm text-white/65">Quick questions? Message us directly for a faster response.</span>
                </span>
                <ArrowUpRight aria-hidden className="size-6 text-orange transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </Container>
      </Section>

      <FAQSection items={generalFaqs} tone="white" />
    </>
  );
}
