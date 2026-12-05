import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { cargoSolutions } from "@/lib/home";

/**
 * Expanding accordion panels (desktop): the hovered / focused panel grows and
 * reveals its description. On mobile it becomes a snap-scrolling carousel.
 */
export function SolutionsPanels() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="All-in-One"
          title={
            <>
              Solutions for <span className="text-orange">Every Cargo.</span>
            </>
          }
          description="Whatever you ship — machinery, retail stock or business parcels — there's a tailored way to move it."
        />

        <Reveal className="mt-14">
          <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 lg:h-[460px] lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {cargoSolutions.map(({ icon: Icon, title, text, image, alt, href }, i) => (
              <li
                key={title}
                className="group/panel relative isolate h-[400px] w-[78%] shrink-0 snap-start overflow-hidden rounded-[1.25rem] bg-navy sm:w-[46%] lg:h-full lg:w-auto lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:flex-[3.2] lg:focus-within:flex-[3.2]"
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 50vw"
                  className="-z-20 object-cover transition-transform duration-1000 group-hover/panel:scale-105"
                />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900 via-navy-900/55 to-navy-900/10" />

                <span className="absolute left-5 top-5 font-display text-sm font-extrabold text-white/60">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="grid size-12 place-items-center rounded-xl bg-orange text-white shadow-lg">
                    <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-extrabold leading-tight text-white">
                    <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
                      {title}
                    </Link>
                  </h3>
                  <div className="grid transition-all duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover/panel:grid-rows-[1fr] lg:group-hover/panel:opacity-100 lg:group-focus-within/panel:grid-rows-[1fr] lg:group-focus-within/panel:opacity-100">
                    <div className="overflow-hidden">
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{text}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-bold text-orange">
                        Learn more <ArrowUpRight aria-hidden className="size-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <ButtonLink href="/services" variant="navy" size="lg" arrow>
            Explore All Services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
