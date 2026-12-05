import Link from "next/link";
import { Hash, Route } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { popularSearches, seoBlocks } from "@/lib/home";
import { serviceIcons, type IconName } from "@/lib/icons";

const icons: IconName[] = ["truck", "factory", "route", "door"];

/** Renders `**bold**` segments as <strong>. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className="font-semibold text-navy">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function SeoContent() {
  const loop = [...popularSearches, ...popularSearches];
  return (
    <section className="relative bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Why We Stand Out"
          title={
            <>
              Shree Karni Cargo: <span className="text-orange">Your Reliable Transport Partner</span>
            </>
          }
          description="Road transportation and cargo solutions for businesses — planned around your load, your route and your schedule."
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
          {seoBlocks.map((b, i) => {
            const Icon = serviceIcons[icons[i]] ?? Route;
            return (
              <StaggerItem key={b.title} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[1.25rem] border border-line bg-white p-7 transition-shadow duration-300 hover:shadow-lift sm:p-9">
                  <span
                    aria-hidden
                    className="text-outline-navy pointer-events-none absolute -bottom-6 -right-2 font-display text-[8rem] font-extrabold leading-none transition-transform duration-700 group-hover:-translate-y-2"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mint text-navy transition-colors group-hover:bg-navy group-hover:text-orange">
                      <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                    </span>
                    <h3 className="pt-1 font-display text-xl font-extrabold leading-snug text-navy">{b.title}</h3>
                  </div>
                  <p className="relative mt-5 leading-[1.8] text-muted">
                    <RichText text={b.body} />
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Popular searches marquee */}
        <div className="mt-16 border-t border-line pt-10">
          <h3 className="flex items-center justify-center gap-4 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-navy">
            <span aria-hidden className="h-px w-12 bg-line" /> Popular Searches <span aria-hidden className="h-px w-12 bg-line" />
          </h3>
          <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <ul className="marquee-track flex w-max animate-marquee gap-3 [animation-duration:50s] motion-reduce:animate-none">
              {loop.map((s, i) => (
                <li key={i} aria-hidden={i >= popularSearches.length ? true : undefined}>
                  <Link
                    href={s.href}
                    tabIndex={i >= popularSearches.length ? -1 : undefined}
                    className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-orange hover:text-orange-600"
                  >
                    <Hash aria-hidden className="size-3.5 text-orange" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
