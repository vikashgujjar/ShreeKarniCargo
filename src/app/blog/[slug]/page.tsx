import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, PenLine } from "lucide-react";
import { BlogCard } from "@/components/cards/BlogCard";
import { CTABanner } from "@/components/sections/CTABanner";
import { Badge, ButtonLink, Container, Section } from "@/components/ui/primitives";
import { getPost, posts, readingTime, sortedPosts, type Block } from "@/lib/blog";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, image: post.image, type: "article" });
}

function RenderBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    default:
      return <p>{block.text}</p>;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = sortedPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-surface">
          <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <Container className="relative max-w-4xl pb-14 pt-12 sm:pt-16">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-orange-600">
              <ArrowLeft aria-hidden className="size-4" /> Back to all articles
            </Link>
            <div className="mt-8">
              <Badge>{post.category}</Badge>
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-navy sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{post.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-muted">
              <span className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-full bg-navy text-white">
                  <PenLine aria-hidden className="size-4" />
                </span>
                <span className="font-semibold text-navy">{siteConfig.name} Team</span>
              </span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="flex items-center gap-1.5">
                <Clock aria-hidden className="size-4" /> {readingTime(post)} min read
              </span>
            </div>
          </Container>
        </header>

        <Container className="max-w-5xl">
          <div className="relative -mt-2 aspect-[16/8] overflow-hidden rounded-[1.25rem] shadow-lift">
            <Image src={post.image} alt={post.imageAlt} fill preload sizes="(max-width: 1024px) 100vw, 1000px" className="object-cover" />
          </div>
        </Container>

        <Container className="max-w-3xl py-14 sm:py-16">
          <div className="prose-skc">
            {post.body.map((b, i) => (
              <RenderBlock key={i} block={b} />
            ))}
          </div>

          <aside className="mt-14 flex flex-col gap-6 rounded-[1.25rem] bg-navy p-8 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-xl font-extrabold text-white">Need help with a shipment?</p>
              <p className="mt-1 text-white/70">Get a tailored quote for your cargo — free and with no obligation.</p>
            </div>
            <ButtonLink href="/pricing#quote" className="shrink-0" arrow>
              Get a Quote
            </ButtonLink>
          </aside>
        </Container>
      </article>

      <Section tone="surface">
        <Container>
          <h2 className="font-display text-3xl font-extrabold text-navy">Related Articles</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </Section>

      <CTABanner />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: `${siteConfig.url}${post.image}`,
          author: { "@type": "Organization", name: siteConfig.name },
          publisher: { "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: `${siteConfig.url}/brand/logo-full.png` } },
          mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
        }}
      />
    </>
  );
}
