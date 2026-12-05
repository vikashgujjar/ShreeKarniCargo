import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Reveal } from "@/components/motion/Reveal";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { Badge, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { readingTime, sortedPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Blog — Logistics Insights & Shipping Tips",
  description:
    "Practical guides on road freight, FTL vs PTL, cargo packing, e-way bills and supply chain efficiency from the Shree Karni Cargo team.",
  path: "/blog",
});

export default function BlogPage() {
  const all = sortedPosts();
  const featured = all.find((p) => p.featured) ?? all[0];
  const rest = all.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Blog & Insights"
        title="Logistics Insights to Help Your Business Move Smarter"
        description="Practical advice on road freight, shipping, packing and supply chain efficiency."
        image="/images/warehouse-parcels.jpg"
        imageAlt="Parcels sorted inside a logistics facility"
        crumbs={[{ label: "Blog" }]}
      />

      {/* Featured */}
      <Section className="pb-0 sm:pb-0 lg:pb-0">
        <Container>
          <Reveal>
            <article className="group relative grid overflow-hidden rounded-[1.25rem] border border-line bg-white transition-shadow duration-300 hover:shadow-lift lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge>Featured</Badge>
                  <Badge tone="mint">{featured.category}</Badge>
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold leading-tight text-navy transition-colors group-hover:text-orange-600 sm:text-3xl">
                  <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-4 leading-relaxed text-muted">{featured.excerpt}</p>
                <p className="mt-6 flex items-center gap-3 text-sm text-muted">
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                  <span aria-hidden className="size-1 rounded-full bg-line" />
                  <span className="flex items-center gap-1">
                    <Clock aria-hidden className="size-4" /> {readingTime(featured)} min read
                  </span>
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-display font-bold text-orange-600">
                  Read the full article
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Latest Articles" title="Browse All Articles" className="mb-10" />
          <BlogExplorer posts={rest} />
        </Container>
      </Section>

      <CTABanner title="Have a Shipment to Plan?" text="Put these insights into practice — our team will help you choose the right transport solution." />
    </>
  );
}
