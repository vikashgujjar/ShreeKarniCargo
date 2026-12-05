"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, ChevronDown, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { buttonClasses } from "@/components/ui/primitives";
import { serviceIcons } from "@/lib/icons";
import { services } from "@/lib/services";
import { mainNav, siteConfig, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownId = useId();

  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMenuOpen(false), 140);
  };
  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 flex h-[84px] items-center transition-colors duration-500",
        scrolled ? "bg-transparent" : "bg-white",
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex w-full items-center justify-between gap-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "h-[66px] w-[calc(100%-1.5rem)] max-w-6xl rounded-2xl border border-white/70 bg-white/80 px-4 shadow-[0_18px_40px_-20px_rgb(8_43_80/0.45)] ring-1 ring-navy/5 backdrop-blur-xl sm:w-[calc(100%-3rem)] sm:px-5"
            : "h-[84px] max-w-7xl px-5 sm:px-6 lg:px-8",
        )}
      >
        {/* Reading progress — the orange route fills as you scroll */}
        <motion.span
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className={cn(
            "road-dashes pointer-events-none absolute inset-x-5 bottom-0 origin-left transition-opacity duration-300",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />
        <Link href="/" aria-label={`${siteConfig.name} — Home`} onClick={closeAll} className="shrink-0">
          <Logo className={cn("transition-all duration-300", scrolled ? "h-11" : "h-[58px]")} preload />
        </Link>

        {/* ------------------------------------------------ Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              const hasDropdown = "hasDropdown" in item && item.hasDropdown;
              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={hasDropdown ? openMenu : undefined}
                  onMouseLeave={hasDropdown ? scheduleClose : undefined}
                  onFocus={hasDropdown ? openMenu : undefined}
                  onBlur={
                    hasDropdown
                      ? (e) => {
                          if (!e.currentTarget.contains(e.relatedTarget as Node)) scheduleClose();
                        }
                      : undefined
                  }
                >
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    aria-current={active ? "page" : undefined}
                    aria-haspopup={hasDropdown ? "true" : undefined}
                    aria-expanded={hasDropdown ? menuOpen : undefined}
                    aria-controls={hasDropdown ? dropdownId : undefined}
                    className={cn(
                      "relative flex items-center gap-1 rounded-lg px-4 py-2.5 font-display text-[0.95rem] font-semibold transition-colors",
                      active ? "text-orange" : "text-navy hover:text-orange",
                    )}
                  >
                    {item.label}
                    {hasDropdown && (
                      <ChevronDown
                        aria-hidden
                        className={cn("size-4 transition-transform duration-300", menuOpen && "rotate-180")}
                      />
                    )}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-orange"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </Link>

                  {hasDropdown && (
                    <AnimatePresence>
                      {menuOpen && (
                        <motion.div
                          id={dropdownId}
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full z-50 w-[720px] -translate-x-1/2 pt-4"
                        >
                          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
                            <div className="grid grid-cols-2 gap-1 p-3">
                              {services.map((s) => {
                                const Icon = serviceIcons[s.icon];
                                return (
                                  <Link
                                    key={s.slug}
                                    href={`/services/${s.slug}`}
                                    onClick={closeAll}
                                    className="group flex gap-3.5 rounded-xl p-3.5 transition-colors hover:bg-surface"
                                  >
                                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-mint text-navy transition-colors group-hover:bg-orange group-hover:text-white">
                                      <Icon aria-hidden className="size-5" />
                                    </span>
                                    <span>
                                      <span className="block font-display text-sm font-bold text-navy">{s.title}</span>
                                      <span className="mt-0.5 line-clamp-2 block text-[0.8rem] leading-snug text-muted">
                                        {s.summary}
                                      </span>
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                            <div className="flex items-center justify-between bg-navy px-6 py-4">
                              <p className="text-sm text-white/75">Not sure which service fits your cargo?</p>
                              <Link
                                href="/services"
                                onClick={closeAll}
                                className="group inline-flex items-center gap-1.5 font-display text-sm font-bold text-orange"
                              >
                                View all services
                                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.contact.phoneHref}
            className="hidden items-center gap-2.5 xl:flex"
            aria-label={`Call us on ${siteConfig.contact.phoneDisplay}`}
          >
            <span className="grid size-10 place-items-center rounded-full bg-mint text-navy">
              <Phone aria-hidden className="size-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.7rem] font-medium uppercase tracking-wider text-muted">Call us</span>
              <span className="block font-display text-sm font-bold text-navy">{siteConfig.contact.phoneDisplay}</span>
            </span>
          </a>
          <Link href="/pricing#quote" onClick={closeAll} className={buttonClasses("primary", "md", "hidden sm:inline-flex")}>
            Get a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="grid size-11 place-items-center rounded-lg border border-line text-navy lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </header>
  );
}

/* --------------------------------------------------------------- Mobile drawer */
function MobileDrawer({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <motion.div
            className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl outline-none"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 36 }}
          >
            <div className="flex h-[84px] items-center justify-between border-b border-line px-5">
              <h2 id={titleId} className="sr-only">
                Menu
              </h2>
              <Logo className="h-11" />
              <button
                type="button"
                onClick={onClose}
                className="grid size-11 place-items-center rounded-lg border border-line text-navy"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  const hasDropdown = "hasDropdown" in item && item.hasDropdown;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.04, duration: 0.35 }}
                    >
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex flex-1 items-center gap-3 rounded-lg px-3 py-3.5 font-display text-lg font-bold",
                            active ? "bg-orange-50 text-orange-600" : "text-navy",
                          )}
                        >
                          {active && <span aria-hidden className="h-5 w-1 rounded-full bg-orange" />}
                          {item.label}
                        </Link>
                        {hasDropdown && (
                          <button
                            type="button"
                            onClick={() => setServicesOpen((v) => !v)}
                            aria-expanded={servicesOpen}
                            aria-label="Show services"
                            className="grid size-11 place-items-center rounded-lg text-navy"
                          >
                            <ChevronDown className={cn("size-5 transition-transform", servicesOpen && "rotate-180")} />
                          </button>
                        )}
                      </div>
                      {hasDropdown && (
                        <AnimatePresence initial={false}>
                          {servicesOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden border-l-2 border-mint-600 pl-3 ml-4"
                            >
                              {services.map((s) => (
                                <li key={s.slug}>
                                  <Link
                                    href={`/services/${s.slug}`}
                                    onClick={onClose}
                                    className="block rounded-md px-3 py-2.5 text-[0.95rem] font-medium text-ink/80 hover:text-orange"
                                  >
                                    {s.title}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-line bg-surface p-5">
              <Link href="/pricing#quote" onClick={onClose} className={buttonClasses("primary", "lg", "w-full")}>
                Get a Quote
              </Link>
              <div className="grid grid-cols-3 gap-2">
                <a href={siteConfig.contact.phoneHref} className={buttonClasses("outline", "md", "px-0")} aria-label="Call us">
                  <Phone aria-hidden className="size-4" />
                </a>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("outline", "md", "px-0")}
                  aria-label="WhatsApp us"
                >
                  <MessageCircle aria-hidden className="size-4" />
                </a>
                <a href={`mailto:${siteConfig.contact.email}`} className={buttonClasses("outline", "md", "px-0")} aria-label="Email us">
                  <Mail aria-hidden className="size-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
