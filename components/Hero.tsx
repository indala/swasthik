import Image from "next/image";
import { MapPin, Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/store";

export function Hero() {
  const heroWhatsApp = buildWhatsAppUrl(
    `Hi ${STORE_INFO.owner}, I'd like to order dry fruits from ${STORE_INFO.name} ${STORE_INFO.subtitle}, Gajuwaka.`
  );

  return (
    <section className="relative overflow-hidden bg-[#053319] text-[#FDFBF2]">
      {/* Subtle radial emerald depth + top gold hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(212,175,55,0.14),transparent_55%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 md:py-16 lg:py-20">
        {/* Left: Brand Story & Direct Local CTAs */}
        <div className="md:col-span-6 lg:col-span-6">
          <p
            lang="te"
            className="mb-3 font-telugu text-base font-medium text-[#F3D06B] sm:text-lg"
          >
            {STORE_INFO.teluguName}
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#FDFBF2] sm:text-5xl lg:text-6xl">
            Handpicked Dry Fruits &amp; Nuts in{" "}
            <span className="text-[#F3D06B]">Gajuwaka</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FDFBF2]/85 sm:text-lg">
            Fresh-crop California almonds, whole W180 cashews, roasted
            pistachios, Kashmiri walnuts, plump raisins, and soft dates—packed
            with honest weights for daily nutrition and grand celebrations.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={heroWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#053319] shadow-lg shadow-black/25 transition-all hover:bg-[#F3D06B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D06B]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>

            <a
              href={`tel:${STORE_INFO.primaryPhone}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0A4A26]/70 px-6 py-3.5 text-sm font-semibold text-[#FDFBF2] transition-colors hover:border-[#F3D06B] hover:bg-[#0A4A26]"
            >
              <Phone className="h-4 w-4 text-[#F3D06B]" />
              <span>Call {STORE_INFO.owner}: {STORE_INFO.primaryPhone}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-2.5 border-t border-[#D4AF37]/20 pt-5 text-xs text-[#FDFBF2]/80 sm:flex-row sm:items-center sm:gap-6 sm:text-sm">
            <a
              href="#visit"
              className="inline-flex items-center gap-2 hover:text-[#F3D06B] transition-colors"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#F3D06B]" />
              <span>{STORE_INFO.shortAddress}</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#5EA832]" />
              <span>Retail &amp; Wholesale Packs</span>
            </span>
          </div>
        </div>

        {/* Right: Framed Signature Bowl Visual */}
        <div className="md:col-span-6 lg:col-span-6">
          <div className="relative mx-auto max-w-lg">
            <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#0A4A26] p-2 shadow-2xl shadow-black/40">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/hero-bowl.png"
                  alt="Swasthik Dry Fruits & Nuts signature carved wooden bowl with almonds, cashews, pistachios, walnuts, raisins, and dates"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Subtle grounded store badge */}
            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#0A4A26]/90 px-4 py-2.5 text-xs text-[#FDFBF2]/90">
              <span className="font-medium text-[#F3D06B]">
                6 Signature Varieties
              </span>
              <span>250g · 500g · 1kg · Festive Boxes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
