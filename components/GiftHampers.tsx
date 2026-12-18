import Image from "next/image";
import { Gift, MessageCircle, Sparkles } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/store";

const OCCASIONS = [
  "Wedding & Engagement Return Gifts",
  "Diwali, Sankranti & Ugadi Hampers",
  "Corporate & Office Festive Boxes",
  "Custom Mixes (4-Nut & 6-Nut Assortments)",
];

export function GiftHampers() {
  const hamperWhatsApp = buildWhatsAppUrl(
    `Hi ${STORE_INFO.owner}, I'd like to inquire about custom dry fruit gift hampers from ${STORE_INFO.name} ${STORE_INFO.subtitle}.`
  );

  return (
    <section
      id="hampers"
      className="relative overflow-hidden bg-[#053319] py-16 text-[#FDFBF2] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(212,175,55,0.12),transparent_55%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-12">
        {/* Left: Image */}
        <div className="animate-on-scroll [animation:animationIn_0.75s_ease-out_0.1s_both] md:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#0A4A26] p-2 shadow-xl shadow-black/30">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src="/images/gift-hamper.png"
                alt="Luxury emerald and gold festive dry fruit gift hamper box from Swasthik Dry Fruits & Nuts"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right: Copy & Custom Quote CTA */}
        <div className="animate-on-scroll [animation:animationIn_0.75s_ease-out_0.2s_both] md:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0A4A26] px-3.5 py-1 text-xs font-semibold text-[#F3D06B]">
            <Gift className="h-3.5 w-3.5" />
            <span>Festive &amp; Bulk Gifting</span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#FDFBF2] sm:text-4xl">
            Custom Dry Fruit Gift Boxes for Every Celebration
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-[#FDFBF2]/80 sm:text-base">
            Whether you need 10 family gift boxes or 500 wedding return
            hampers in Visakhapatnam, we pack fresh assortments tailored to
            your budget and box design.
          </p>

          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {OCCASIONS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-xl border border-[#D4AF37]/20 bg-[#0A4A26]/60 px-3.5 py-2.5 text-xs font-medium text-[#FDFBF2]/90"
              >
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F3D06B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={hamperWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#053319] transition-colors hover:bg-[#F3D06B]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Request Custom Quote</span>
            </a>
            <span className="text-xs text-[#FDFBF2]/75">
              Bulk discounts available on advance orders
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
