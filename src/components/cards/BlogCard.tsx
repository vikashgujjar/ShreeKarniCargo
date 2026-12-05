import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { readingTime, type Post } from "@/lib/blog";
import { cn, formatDate } from "@/lib/utils";

export function BlogCard({ post, className }: { post: Post; className?: string }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <Badge tone="navy" className="absolute left-4 top-4">
          {post.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-3 text-xs font-medium text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden className="size-1 rounded-full bg-line" />
          <span className="flex items-center gap-1">
            <Clock aria-hidden className="size-3.5" /> {readingTime(post)} min read
          </span>
        </p>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy transition-colors group-hover:text-orange-600">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-[0.93rem] leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy">
          Read article
          <ArrowUpRight aria-hidden className="size-4 text-orange transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
