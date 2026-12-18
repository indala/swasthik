import { Phone, MessageCircle } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/store";

export function MobileActionBar() {
  const quickWhatsApp = buildWhatsAppUrl(
    `Hi ${STORE_INFO.owner}, I'd like to order from ${STORE_INFO.name} ${STORE_INFO.subtitle}.`
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#D4AF37]/40 bg-[#053319]/95 p-3 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={`tel:${STORE_INFO.primaryPhone}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0A4A26] py-2.5 text-xs font-bold text-[#FDFBF2]"
        >
          <Phone className="h-3.5 w-3.5 text-[#F3D06B]" />
          <span>Call {STORE_INFO.owner}</span>
        </a>
        <a
          href={quickWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] py-2.5 text-xs font-bold text-[#053319]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp Order</span>
        </a>
      </div>
    </div>
  );
}
