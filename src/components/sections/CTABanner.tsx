import Image from "next/image";
import { Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { siteConfig, whatsappHref } from "@/lib/site";

export function CTABanner({
  title = "Ready to Move Your Cargo?",
  text = "Let's find the right transportation solution for your business.",
  cta = "Request a Free Quote",
  href = "/pricing#quote",
}: {
  title?: string;
  text?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[1.5rem] bg-navy px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <Image
              src="/images/truck-monochrome.jpg"
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="-z-20 object-cover object-center opacity-30 mix-blend-luminosity"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
            {/* Orange swoosh accent — nods to the arc in the logo */}
            <svg
              aria-hidden
              viewBox="0 0 400 200"
              className="absolute -right-28 -top-24 -z-10 w-[380px] text-orange opacity-80 max-lg:hidden"
            >
              <path d="M10 180 C 120 20, 300 -10, 390 70" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
            </svg>
            <div aria-hidden className="road-dashes absolute inset-x-0 bottom-0 opacity-70" />

            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                  {title}
                </h2>
                <p className="mt-4 text-lg text-white/70">{text}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink href={href} size="lg" arrow>
                  {cta}
                </ButtonLink>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-13 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-white/25 px-7 font-display text-[0.95rem] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white hover:text-navy"
                >
                  <WhatsappIcon className="size-5" /> WhatsApp Us
                </a>
              </div>
            </div>
            <p className="mt-10 flex items-center gap-2 text-sm text-white/60">
              <Phone aria-hidden className="size-4 text-orange" />
              Prefer to talk?{" "}
              <a href={siteConfig.contact.phoneHref} className="font-semibold text-white underline-offset-4 hover:underline">
                {siteConfig.contact.phoneDisplay}
              </a>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
