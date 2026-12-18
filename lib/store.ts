export const STORE_INFO = {
  name: "Swasthik",
  subtitle: "Dry Fruits & Nuts",
  teluguName: "స్వస్తిక్ డ్రై ఫ్రూట్స్ & నట్స్",
  owner: "Lokesh",
  primaryPhone: "8639889563",
  secondaryPhone: "9959639563",
  whatsappNumber: "918639889563",
  address: "Chaitanya Nagar, Kanithi Road, Main Road, Gajuwaka, Visakhapatnam-26",
  shortAddress: "Kanithi Road, Gajuwaka, Visakhapatnam-26",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Chaitanya+Nagar+Kanithi+Road+Main+Road+Gajuwaka+Visakhapatnam+530026",
  hours: "Open Daily: 9:00 AM – 9:30 PM",
} as const;

export const PACK_SIZES = ["250g", "500g", "1kg", "Bulk (5kg+)"] as const;
export type PackSize = (typeof PACK_SIZES)[number];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ProductItem {
  id: string;
  name: string;
  localName: string;
  category: "Nuts" | "Dried Fruits";
  grade: string;
  image: string;
  description: string;
  highlights: string[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "almonds",
    name: "Almonds",
    localName: "Badam",
    category: "Nuts",
    grade: "California & Mamra",
    image: "/images/almonds.png",
    description:
      "Crunchy, oil-rich whole kernels selected for daily soaking, snacking, and traditional sweets.",
    highlights: ["Rich in Vitamin E", "Uniform whole kernels"],
  },
  {
    id: "cashews",
    name: "Cashews",
    localName: "Kaju",
    category: "Nuts",
    grade: "Whole W180 / W240",
    image: "/images/cashews.png",
    description:
      "Creamy, ivory-white whole cashews with a naturally sweet bite—ideal for curries, kheer, and gifting.",
    highlights: ["Jumbo whole grade", "Naturally sweet crunch"],
  },
  {
    id: "pistachios",
    name: "Pistachios",
    localName: "Pista",
    category: "Nuts",
    grade: "Roasted & Lightly Salted",
    image: "/images/pistachios.png",
    description:
      "Vibrant green kernels inside naturally open shells, lightly roasted for an aromatic everyday snack.",
    highlights: ["High protein snack", "Crisp roasted finish"],
  },
  {
    id: "walnuts",
    name: "Walnuts",
    localName: "Akhrot",
    category: "Nuts",
    grade: "Kashmiri Snow-White Halves",
    image: "/images/walnuts.png",
    description:
      "Fresh, non-bitter walnut halves packed with Omega-3 goodness for brain health and baking.",
    highlights: ["Omega-3 rich", "Fresh harvest stock"],
  },
  {
    id: "raisins",
    name: "Raisins",
    localName: "Kishmish",
    category: "Dried Fruits",
    grade: "Golden & Black Seedless",
    image: "/images/raisins.png",
    description:
      "Plump, sun-dried golden and black raisins with balanced sweetness for payasam, biryanis, and morning bowls.",
    highlights: ["Zero added sugar", "Soft & plump"],
  },
  {
    id: "dates",
    name: "Dates",
    localName: "Khajoor",
    category: "Dried Fruits",
    grade: "Medjool & Kimia",
    image: "/images/dates.png",
    description:
      "Soft, caramel-rich dates packed with natural iron and energy—an wholesome substitute for refined sugar.",
    highlights: ["Natural energy boost", "Soft, moist texture"],
  },
];
