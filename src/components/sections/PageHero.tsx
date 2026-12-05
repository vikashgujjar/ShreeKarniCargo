import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { JsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Crumb = { label: string; href?: string };

/** Inner-page hero: navy band, breadcrumb, title and a framed photo. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image: string;
  imageAlt?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[46%]">
        <Image src={image} alt={imageAlt} fill preload sizes="(max-width: 1024px) 100vw, 46vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-navy/80 lg:bg-gradient-to-r lg:from-navy lg:via-navy/50 lg:to-navy/10" />
      </div>
      <div aria-hidden className="road-dashes absolute inset-x-0 bottom-0 opacity-90" />

      <Container className="py-16 sm:py-20 lg:py-24">
        <Reveal className="max-w-2xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
              {all.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
                  {c.href && i < all.length - 1 ? (
                    <Link href={c.href} className="transition-colors hover:text-orange">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <Eyebrow light className="mt-8">
            {eyebrow}
          </Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          {description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{description}</p>}
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </Container>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: `${siteConfig.url}${c.href}` } : {}),
          })),
        }}
      />
    </section>
  );
}
