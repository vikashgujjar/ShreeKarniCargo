"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { BlogCard } from "@/components/cards/BlogCard";
import { blogCategories, type Post } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function BlogExplorer({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const deferredQuery = useDeferredValue(query);
  const searchId = useId();

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q)),
    );
  }, [posts, category, deferredQuery]);

  const categories = ["All", ...blogCategories];

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {categories.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={active}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  active ? "text-white" : "border border-line bg-white text-navy hover:border-navy/30",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="blog-cat"
                    className="absolute inset-0 -z-0 rounded-full bg-navy"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            );
          })}
        </div>
        <div className="relative w-full lg:w-80">
          <label htmlFor={searchId} className="sr-only">
            Search articles
          </label>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="h-12 w-full rounded-[var(--radius-control)] border border-line bg-white pl-11 pr-10 text-[0.95rem] transition-[border-color,box-shadow] placeholder:text-muted/70 hover:border-navy/30 focus:border-navy focus:outline-none focus:ring-4 focus:ring-navy/10 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-muted hover:text-navy"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"} found
      </p>

      {results.length > 0 ? (
        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <BlogCard post={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-10 rounded-[var(--radius-card)] border border-dashed border-line bg-surface px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-navy">No articles found</p>
          <p className="mt-2 text-muted">Try a different search term or category.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-5 text-sm font-semibold text-orange-600 underline-offset-4 hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
