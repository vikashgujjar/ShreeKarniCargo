import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/primitives";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { services } from "@/lib/services";
import { mainNav, siteConfig, whatsappHref } from "@/lib/site";

const socials = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinIcon },
  { key: "x", label: "X (Twitter)", Icon: XIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
] as const;

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const { contact } = siteConfig;

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white">
      {/* Signature orange road line */}
      <div aria-hidden className="road-dashes opacity-80" />
      <div aria-hidden className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />

      <Container className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Home`}
              className="inline-block rounded-xl bg-white px-4 py-3 shadow-card"
            >
              <Logo className="h-14" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-white/65">
              Reliable transportation and cargo solutions designed to keep your business moving — delivered with
              commitment, care and confidence.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Social media">
              {socials.map(({ key, label, Icon }) => {
                const href = siteConfig.social[key];
                return (
                  <li key={key}>
                    <a
                      href={href || "#"}
                      aria-label={label}
                      {...(href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="grid size-10 place-items-center rounded-lg border border-white/12 text-white/75 transition-all hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-white"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/65 transition-colors hover:text-orange">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/pricing#quote" className="text-white/65 transition-colors hover:text-orange">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/65 transition-colors hover:text-orange">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Get in Touch</h2>
            <ul className="mt-5 space-y-4 text-white/70">
              <li className="flex gap-3">
                <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-orange" />
                <a href={contact.phoneHref} className="hover:text-white">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-orange" />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-orange" />
                <address className="not-italic">
                  {contact.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-orange" />
                <span>{contact.hours}</span>
              </li>
            </ul>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-[#25D366]/10 px-4 py-2.5 text-sm font-semibold text-[#5be38d] ring-1 ring-inset ring-[#25D366]/30 transition-colors hover:bg-[#25D366] hover:text-white"
            >
              <WhatsappIcon className="size-4" />
              Chat on WhatsApp
              <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
            Transport <span className="text-orange">|</span> Logistics <span className="text-orange">|</span> Supply Chain
          </p>
        </div>
      </Container>
    </footer>
  );
}
