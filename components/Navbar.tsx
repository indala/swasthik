import { Phone, MessageCircle } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/store";
import { BrandMark } from "@/components/BrandMark";

const NAV_LINKS = [
  { href: "#collection", label: "Collection" },
  // { href: "#hampers", label: "Gift Hampers" },
  { href: "#why-swasthik", label: "Why Us" },
  { href: "#visit", label: "Visit Store" },
];

export function Navbar() {
  const quickWhatsApp = buildWhatsAppUrl(
    `Hi, I'd like to know today's prices at ${STORE_INFO.name} ${STORE_INFO.subtitle}.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/25 bg-[#053319]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="group flex items-center gap-3 focus:outline-none">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#0A4A26] p-1 transition-colors group-hover:border-[#F3D06B]">
            <BrandMark className="h-9 w-9" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-wide text-[#FDFBF2] sm:text-2xl">
              {STORE_INFO.name}
            </span>
            <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#F3D06B]">
              {STORE_INFO.subtitle}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FDFBF2]/85 transition-colors hover:text-[#F3D06B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3D06B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${STORE_INFO.primaryPhone}`}
            className="hidden items-center gap-1.5 rounded-full border border-[#D4AF37]/50 px-3.5 py-2 text-xs font-semibold text-[#FDFBF2] transition-colors hover:border-[#F3D06B] hover:bg-[#0A4A26] sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#F3D06B]" />
            <span>{STORE_INFO.primaryPhone}</span>
          </a>
          <a
            href={quickWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-sm:hidden min-h-[40px] items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#053319] shadow-sm transition-all hover:bg-[#F3D06B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D06B]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp Order</span>
          </a>
        </div>
      </div>
      <nav aria-label="Section links" className="flex justify-between overflow-x-auto px-4 pb-1 text-xs font-medium whitespace-nowrap text-[#FDFBF2]/85 md:hidden">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="inline-flex min-h-[40px] items-center px-2 transition-colors hover:text-[#F3D06B]">{link.label}</a>
        ))}
      </nav>
    </header>
  );
}
