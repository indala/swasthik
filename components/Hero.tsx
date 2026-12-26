import Image from "next/image";
import { MapPin, Phone, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/store";
import { FruitBackdrop } from "@/components/FruitBackdrop";

export function Hero() {
  const heroWhatsApp = buildWhatsAppUrl(
    `Hi, I'd like to order dry fruits from ${STORE_INFO.name} ${STORE_INFO.subtitle}, Gajuwaka.`
  );

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_75%_38%,#0A4A26_0%,#053319_52%,#021D0E_100%)] text-[#FDFBF2]">
      <FruitBackdrop />

      {/* Subtle warm gold atmospheric glow behind the signature bowl */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_40%,rgba(243,208,107,0.16),transparent_48%)]"
      />

      {/* Bottom gold hairline separator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 md:py-20 lg:py-24">
        {/* Left: Brand Story & Direct Local CTAs */}
        <div className="md:col-span-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0A4A26]/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F3D06B]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Fresh Harvest, Gajuwaka</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#FDFBF2] sm:text-5xl lg:text-[3.75rem]">
            <span className="hero-line">Handpicked Dry Fruits</span>
            <span className="hero-line">
            &amp; Nuts in{" "}
            <span className="hero-glint bg-clip-text text-transparent">
              Gajuwaka
            </span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FDFBF2]/85 sm:text-lg">
            Hand-sorted almonds, whole cashews, roasted pistachios, walnuts,
            plump raisins, and soft dates—packed with honest weights for daily
            nutrition and gifting.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#choose" className="rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#053319] shadow-lg shadow-black/30 hover:bg-[#F3D06B]">
              See what&apos;s fresh
            </a>
            <a
              href={heroWhatsApp}
              data-order="whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 px-6 py-3.5 text-sm font-semibold text-[#FDFBF2] transition-all hover:-translate-y-0.5 hover:border-[#F3D06B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D06B]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>

            <a
              href={`tel:${STORE_INFO.primaryPhone}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0A4A26]/70 px-6 py-3.5 text-sm font-semibold text-[#FDFBF2] transition-all hover:-translate-y-0.5 hover:border-[#F3D06B] hover:bg-[#0A4A26]"
            >
              <Phone className="h-4 w-4 text-[#F3D06B]" />
              <span className="tabular-nums">Call {STORE_INFO.primaryPhone}</span>
            </a>
          </div>

          <div className="mt-9 flex flex-col gap-3 border-t border-[#D4AF37]/20 pt-5 text-xs text-[#FDFBF2]/80 sm:flex-row sm:items-center sm:gap-6 sm:text-sm">
            <a
              href="#visit"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#F3D06B]"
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

        {/* Right: Framed Signature Bowl Visual with subtle gold corner accents */}
        <div className="md:col-span-6 lg:col-span-6">
          <div className="relative mx-auto max-w-lg">
            {/* Subtle corner framing flourishes matching the SplashScreen motif */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-2 h-6 w-6 rounded-tl-xl border-l-2 border-t-2 border-[#F3D06B]/65"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 h-6 w-6 rounded-br-xl border-b-2 border-r-2 border-[#F3D06B]/65"
            />

            <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#0A4A26]/80 p-2 shadow-2xl shadow-black/45">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/hero-bowl.png"
                  alt="Swasthik Dry Fruits & Nuts signature carved wooden bowl with almonds, cashews, pistachios, walnuts, raisins, and dates"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                {/* Soft bottom vignette for studio depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#053319]/45 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
