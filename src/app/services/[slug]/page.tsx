import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQSection } from "@/components/sections/FAQ";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { Badge, ButtonLink, Container, Eyebrow, Section, SectionHeading } from "@/components/ui/primitives";
import { serviceIcons } from "@/lib/icons";
import { pageMetadata } from "@/lib/seo";
import { getService, services } from "@/lib/services";
import { siteConfig, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = serviceIcons[service.icon];
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/pricing#quote" size="lg" arrow>
            Request a Quote
          </ButtonLink>
          <a
            href={whatsappHref(`Hello, I'd like to enquire about ${service.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center gap-2 rounded-[var(--radius-control)] border border-white/25 px-7 font-display text-[0.95rem] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white hover:text-navy"
          >
            <WhatsappIcon className="size-5" /> Enquire on WhatsApp
          </a>
        </div>
      </PageHero>

      <Section>
        <Container className="grid gap-14 lg:grid-cols-12">
          {/* Main column */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-mint text-navy">
                  <Icon aria-hidden className="size-6" />
                </span>
                {service.badge && <Badge>{service.badge}</Badge>}
              </div>
              <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
                Service Overview
              </h2>
              <div className="prose-skc mt-6 text-ink/80">
                {service.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-surface p-6">
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-navy">Ideal for</p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {service.idealFor.map((t) => (
                    <li key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy">
                      <Check aria-hidden className="size-3.5 text-orange" strokeWidth={3} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="relative mt-12 aspect-[16/8] overflow-hidden rounded-[1.25rem]">
              <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 1024px) 100vw, 800px" className="object-cover" />
              <div aria-hidden className="road-dashes absolute inset-x-0 bottom-0" />
            </Reveal>

            {/* Benefits */}
            <div className="mt-16">
              <Eyebrow>Benefits</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-navy">Why Businesses Choose This Service</h2>
              <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.benefits.map((b, i) => (
                  <StaggerItem key={b.title} className="rounded-[var(--radius-card)] border border-line p-6 transition-colors hover:border-orange/40">
                    <span className="font-display text-sm font-extrabold text-orange">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy">{b.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{b.text}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            {/* Process */}
            <div className="mt-16">
              <Eyebrow>Process</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-navy">How It Works</h2>
              <ol className="relative mt-8 space-y-0">
                {service.process.map((step, i) => (
                  <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                    {i < service.process.length - 1 && (
                      <span aria-hidden className="absolute left-[23px] top-12 bottom-0 border-l-2 border-dashed border-orange/40" />
                    )}
                    <span className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-navy font-display font-extrabold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-2.5">
                      <h3 className="font-display text-lg font-bold text-navy">{step.title}</h3>
                      <p className="mt-1 leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-32">
              <div className="overflow-hidden rounded-[var(--radius-card)] border border-line">
                <p className="bg-navy px-6 py-4 font-display font-bold text-white">All Services</p>
                <ul className="divide-y divide-line">
                  {services.map((s) => {
                    const active = s.slug === service.slug;
                    return (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "group flex items-center justify-between gap-3 px-6 py-3.5 text-[0.95rem] font-medium transition-colors",
                            active ? "bg-orange-50 text-orange-600" : "text-navy hover:bg-surface hover:text-orange-600",
                          )}
                        >
                          {s.title}
                          <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-navy p-7 text-white">
                <div aria-hidden className="absolute -right-12 -top-12 size-40 rounded-full bg-orange/20 blur-2xl" />
                <h2 className="relative font-display text-xl font-extrabold text-white">Need this service?</h2>
                <p className="relative mt-2 text-sm leading-relaxed text-white/70">
                  Share your route and cargo details — we&apos;ll respond with a tailored quotation.
                </p>
                <ButtonLink href="/pricing#quote" className="relative mt-6 w-full" arrow>
                  Get a Free Quote
                </ButtonLink>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="relative mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
                >
                  <Phone aria-hidden className="size-4 text-orange" /> {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </Container>
      </Section>

      <FAQSection items={service.faqs} title={`${service.shortTitle} — FAQs`} />

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Explore More"
            title="Related Services"
            action={
              <ButtonLink href="/services" variant="outline" arrow>
                View All Services
              </ButtonLink>
            }
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Container>
      </Section>

      <CTABanner title={`Ready to Book ${service.shortTitle}?`} />
    </>
  );
}
