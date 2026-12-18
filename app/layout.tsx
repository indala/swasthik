import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Sans_Telugu,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  variable: "--font-telugu",
  subsets: ["telugu"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Swasthik Dry Fruits & Nuts | Gajuwaka, Visakhapatnam",
  description:
    "Handpicked Almonds, Cashews, Pistachios, Walnuts, Raisins, Dates, and custom festive gift hampers in Chaitanya Nagar, Kanithi Road, Main Road, Gajuwaka, Visakhapatnam-26. Call or WhatsApp Lokesh at 8639889563.",
  keywords: [
    "Swasthik Dry Fruits & Nuts",
    "Dry Fruits Gajuwaka",
    "Dry Fruits Visakhapatnam",
    "Almonds Cashews Pistachios Gajuwaka",
    "Wedding Gift Hampers Visakhapatnam",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${notoTelugu.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FDFBF2] text-[#1A1A14] font-sans selection:bg-[#D4AF37]/30 selection:text-[#053319]">
        {children}
      </body>
    </html>
  );
}
