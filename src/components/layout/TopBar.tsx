import { Clock, Mail, Phone } from "lucide-react";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { siteConfig, whatsappHref } from "@/lib/site";

export function TopBar() {
  const { contact } = siteConfig;
  return (
    <div className="hidden bg-navy text-[0.8rem] text-white/75 md:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2">
          <Clock aria-hidden className="size-3.5 text-orange" />
          {contact.hours}
        </p>
        <div className="flex items-center gap-6">
          <a href={`mailto:${contact.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
            <Mail aria-hidden className="size-3.5 text-orange" />
            {contact.email}
          </a>
          <a href={contact.phoneHref} className="flex items-center gap-2 transition-colors hover:text-white">
            <Phone aria-hidden className="size-3.5 text-orange" />
            {contact.phoneDisplay}
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <WhatsappIcon className="size-3.5 text-orange" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.6)] transition-all hover:-translate-y-1 sm:bottom-7 sm:right-7"
    >
      <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" />
      <WhatsappIcon className="size-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 group-hover:pr-1 sm:inline">
        Enquire on WhatsApp
      </span>
    </a>
  );
}
