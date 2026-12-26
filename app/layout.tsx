import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { STORE_INFO } from "@/lib/store";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://swasthikdryfruits.com";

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

const SITE_TITLE = "Swasthik Dry Fruits & Nuts | Gajuwaka, Visakhapatnam";
const SITE_DESCRIPTION =
  "Hand-sorted almonds, cashews, pistachios, walnuts, raisins, dates, anjeer, seeds, berries, sugar-free chocolates, and mixed dry fruit jars in Chaitanya Nagar, Kanithi Road, Gajuwaka, Visakhapatnam-26. Call or WhatsApp 8639889563.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Swasthik Dry Fruits & Nuts",
    "Dry Fruits Gajuwaka",
    "Dry Fruits Visakhapatnam",
    "Almonds Cashews Pistachios Gajuwaka",
    "Anjeer Dates Seeds Visakhapatnam",
    "Sugar-Free Chocolates Gajuwaka",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${STORE_INFO.name} ${STORE_INFO.subtitle}`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/hero-bowl.png",
        width: 1200,
        height: 900,
        alt: "Swasthik Dry Fruits & Nuts bowl with almonds, cashews, pistachios, walnuts, raisins, and dates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/hero-bowl.png"],
  },
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: `${STORE_INFO.name} ${STORE_INFO.subtitle}`,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-bowl.png`,
  telephone: [`+91${STORE_INFO.primaryPhone}`, `+91${STORE_INFO.secondaryPhone}`],
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chaitanya Nagar, Kanithi Road, Main Road, Gajuwaka",
    addressLocality: "Visakhapatnam",
    addressRegion: "Andhra Pradesh",
    postalCode: "530026",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.6799418,
    longitude: 83.1969569,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:30",
    },
  ],
  areaServed: {
    "@type": "City",
    name: "Visakhapatnam",
  },
  hasMap: STORE_INFO.mapsQueryUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FDFBF2] text-[#1A1A14] font-sans selection:bg-[#D4AF37]/30 selection:text-[#053319]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
          }}
        />
        {children}
      </body>
    </html>
  );
}
