import { MapPin, Phone, Clock, Navigation, MessageCircle } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/store";
import { FruitBackdrop } from "@/components/FruitBackdrop";

export function VisitSection() {
  const visitWhatsApp = buildWhatsAppUrl(
    `Hi, I'd like directions or store details for ${STORE_INFO.name} ${STORE_INFO.subtitle} in Gajuwaka.`
  );

  return (
    <footer
      id="visit"
      className="border-t border-[#D4AF37]/30 bg-[#053319] pb-24 pt-16 text-[#FDFBF2] md:pb-12"
    >
      <FruitBackdrop />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="animate-on-scroll [animation:animationIn_0.4s_ease-out_0.05s_both] grid gap-8 rounded-2xl border border-[#D4AF37]/35 bg-[#0A4A26]/75 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Store Address & Hours */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold text-[#FDFBF2] sm:text-4xl">
              Visit Our Gajuwaka Store
            </h2>

            <div className="mt-5 space-y-3.5 text-sm text-[#FDFBF2]/85">
              <div className="flex items-start gap-3">
                <MapPin className="animate-on-scroll pin-drop mt-0.5 h-5 w-5 shrink-0 text-[#F3D06B]" />
                <p className="leading-relaxed">{STORE_INFO.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#F3D06B]" />
                <p>{STORE_INFO.hours}<br /><strong className="text-[#F3D06B]">{STORE_INFO.delivery}</strong></p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={STORE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#053319] transition-colors hover:bg-[#F3D06B]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Open in Google Maps</span>
              </a>
              <a
                href={visitWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D4AF37]/50 px-5 py-2.5 text-xs font-semibold text-[#FDFBF2] transition-colors hover:border-[#F3D06B] hover:bg-[#053319]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#F3D06B]" />
                <span>Message Us</span>
              </a>
            </div>
          </div>

          {/* Direct Contact Card */}
          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#053319]/90 p-5 sm:p-6 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F3D06B]">
              Direct Orders &amp; Inquiries
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[#FDFBF2]">
              Speak with Us
            </p>
            <p className="mt-1 text-xs text-[#FDFBF2]/75">
              Call or WhatsApp for today&apos;s rates, home delivery in
              Gajuwaka, and festive gift box orders.
            </p>

            <div className="mt-4 space-y-2.5">
              <a
                href={`tel:${STORE_INFO.primaryPhone}`}
                className="flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#0A4A26]/70 px-4 py-3 text-sm font-semibold text-[#FDFBF2] transition-colors hover:border-[#F3D06B]"
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#F3D06B]" />
                  <span>Primary / WhatsApp</span>
                </span>
                <span className="font-semibold tabular-nums tracking-wide text-[#F3D06B]">
                  {STORE_INFO.primaryPhone}
                </span>
              </a>

              <a
                href={`tel:${STORE_INFO.secondaryPhone}`}
                className="flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#0A4A26]/70 px-4 py-3 text-sm font-semibold text-[#FDFBF2] transition-colors hover:border-[#F3D06B]"
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#F3D06B]" />
                  <span>Alternate Number</span>
                </span>
                <span className="font-semibold tabular-nums tracking-wide text-[#F3D06B]">
                  {STORE_INFO.secondaryPhone}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="animate-on-scroll [animation:animationIn_0.4s_ease-out_0.1s_both] mt-6 overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0A4A26]/75 shadow-lg">
          <iframe
            title="Swasthik Dry Fruits and Nuts location on Google Maps"
            src={STORE_INFO.mapsEmbedUrl}
            className="h-[320px] w-full border-0 sm:h-[380px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#D4AF37]/20 pt-6 text-xs text-[#FDFBF2]/65 sm:flex-row">
          <p>
            © 2026 {STORE_INFO.name} {STORE_INFO.subtitle}
            . All rights reserved.
          </p>
          <p>Gajuwaka, Visakhapatnam-26</p>
        </div>
      </div>
    </footer>
  );
}
