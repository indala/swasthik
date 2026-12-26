export const STORE_INFO = {
  name: "Swasthik",
  subtitle: "Dry Fruits & Nuts",
  primaryPhone: "8639889563",
  secondaryPhone: "9959639563",
  whatsappNumber: "918639889563",
  address: "Chaitanya Nagar, Kanithi Road, Main Road, Gajuwaka, Visakhapatnam-26",
  shortAddress: "Kanithi Road, Gajuwaka, Visakhapatnam-26",
  mapsQueryUrl: "https://maps.app.goo.gl/siKbHkV9uc58WPdV9",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3801.3706602790276!2d83.19695687492889!3d17.67994178325805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39690fa12e8967%3A0x75a59e0ab0c7cd60!2sSwasthik%20dry%20fruits%20and%20nuts!5e0!3m2!1sen!2sin!4v1797955501569!5m2!1sen!2sin",
  hours: "Open Daily: 9:00 AM – 9:30 PM",
  delivery: "Free home delivery within 7 km",
} as const;



export const PACK_SIZES = ["250g", "500g", "1kg", "Bulk (5kg+)"] as const;
export type PackSize = (typeof PACK_SIZES)[number];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type ProductCategory =
  | "Nuts"
  | "Dried Fruits"
  | "Seeds"
  | "Berries"
  | "Chocolates"
  | "Mixes & Jars";

export interface ProductItem {
  id: string;
  name: string;
  localName: string;
  category: ProductCategory;
  grade: string;
  image: string;
  description: string;
  highlights: string[];
}

export interface OrderBagItem {
  productId: string;
  name: string;
  localName: string;
  packSize: PackSize;
  quantity: number;
}

export function buildOrderBagWhatsAppUrl(items: OrderBagItem[]): string {
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.localName}) — ${item.packSize} x ${item.quantity}`
  );
  const message = [
    `Hi ${STORE_INFO.name} ${STORE_INFO.subtitle},`,
    `Please share today's rates and availability for:`,
    "",
    ...lines,
    "",
    `Location: ${STORE_INFO.shortAddress}`,
  ].join("\n");

  return buildWhatsAppUrl(message);
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "almonds",
    name: "Almonds",
    localName: "Badam",
    category: "Nuts",
    grade: "Whole Kernels",
    image: "/images/almonds.png",
    description:
      "Sorted whole almonds with a crisp bite for soaking, snacking, and sweets.",
    highlights: ["Uniform whole size", "No broken pieces"],
  },
  {
    id: "cashews",
    name: "Cashews",
    localName: "Kaju",
    category: "Nuts",
    grade: "Whole W180 / W240",
    image: "/images/cashews.png",
    description:
      "Creamy, ivory-white whole cashews for curries, payasam, and festive gifting.",
    highlights: ["Whole jumbo grades", "Clean & sweet taste"],
  },
  {
    id: "pistachios",
    name: "Pistachios",
    localName: "Pista",
    category: "Nuts",
    grade: "Roasted & Lightly Salted",
    image: "/images/pistachios.png",
    description:
      "Naturally open-shell pistachios, lightly roasted and salted for everyday snacking.",
    highlights: ["Evenly roasted", "Easy to shell"],
  },
  {
    id: "walnuts",
    name: "Walnuts",
    localName: "Akhrot",
    category: "Nuts",
    grade: "Light Halves",
    image: "/images/walnuts.png",
    description:
      "Clean, light-coloured walnut halves with a mild, non-bitter crunch for daily use.",
    highlights: ["Fresh stock", "Minimal breakage"],
  },
  {
    id: "raisins",
    name: "Raisins",
    localName: "Kishmish",
    category: "Dried Fruits",
    grade: "Golden & Black Seedless",
    image: "/images/raisins.png",
    description:
      "Soft, seedless golden and black raisins for biryanis, kheer, and morning bowls.",
    highlights: ["No added sugar", "Clean & stem-free"],
  },
  {
    id: "dates",
    name: "Dates",
    localName: "Khajoor",
    category: "Dried Fruits",
    grade: "Soft & Moist Varieties",
    image: "/images/dates.png",
    description:
      "Soft, naturally sweet dates with a rich texture for daily energy and sweets.",
    highlights: ["Naturally sweet", "Freshly packed"],
  },
  {
    id: "anjeer",
    name: "Anjeer",
    localName: "Dried Figs",
    category: "Dried Fruits",
    grade: "Whole Flat Rounds",
    image: "/images/anjeer.jpg",
    description:
      "Soft, honey-sweet dried figs strung and graded for soaking, desserts, and daily snacking.",
    highlights: ["Soft & chewy texture", "Naturally sweet"],
  },
  {
    id: "pumpkin-seeds",
    name: "Pumpkin Seeds",
    localName: "Kaddu Beej",
    category: "Seeds",
    grade: "Raw Green Pepitas",
    image: "/images/pumpkin-seeds.jpg",
    description:
      "Clean, hulled green pumpkin seeds with a mild nutty crunch for salads, trail mixes, and snacking.",
    highlights: ["Ready to eat", "Hulled & clean"],
  },
  {
    id: "sunflower-seeds",
    name: "Sunflower Seeds",
    localName: "Surajmukhi Beej",
    category: "Seeds",
    grade: "Raw Hulled Kernels",
    image: "/images/sunflower-seeds.jpg",
    description:
      "Plump, shell-free sunflower seed kernels for breakfast bowls, baking, and roasted mixes.",
    highlights: ["Shell-free kernels", "Mild nutty taste"],
  },
  {
    id: "watermelon-seeds",
    name: "Watermelon Seeds",
    localName: "Magaj / Tarbooz Beej",
    category: "Seeds",
    grade: "Peeled White Kernels",
    image: "/images/watermelon-seeds.jpg",
    description:
      "Flat, ivory-white peeled watermelon seeds widely used in gravies, sweets, and seed mixes.",
    highlights: ["Cleanly peeled", "Ideal for cooking & sweets"],
  },
  {
    id: "muskmelon-seeds",
    name: "Muskmelon Seeds",
    localName: "Kharbuja Beej",
    category: "Seeds",
    grade: "Peeled Whole Kernels",
    image: "/images/muskmelon-seeds.jpg",
    description:
      "Slender, cream-white muskmelon seeds for traditional sweets, kheer, thandai, and daily mixes.",
    highlights: ["Clean whole kernels", "No added salt"],
  },
  {
    id: "berries",
    name: "Mixed Berries",
    localName: "Dried Berries",
    category: "Berries",
    grade: "Cranberry & Blueberry Mix",
    image: "/images/berries.jpg",
    description:
      "Sweet-tart dried cranberries, blueberries, and blackberries for snacking, oats, and baking.",
    highlights: ["Sweet & tangy mix", "Ready to eat"],
  },
  {
    id: "sugar-free-chocolates",
    name: "Sugar-Free Chocolates",
    localName: "Dark Nut Bites",
    category: "Chocolates",
    grade: "No Added Sugar",
    image: "/images/sugar-free-chocolates.jpg",
    description:
      "Rich dark chocolate bites topped with almonds and pistachios, made without added refined sugar.",
    highlights: ["No added sugar", "With roasted nuts"],
  },
  {
    id: "mixed-dry-fruits-jar",
    name: "Mixed Dry Fruits & Nuts Jar",
    localName: "Assorted Jar",
    category: "Mixes & Jars",
    grade: "Ready-to-Eat Jar",
    image: "/images/mixed-dry-fruits-jar.jpg",
    description:
      "Airtight jar packed with almonds, cashews, pistachios, walnuts, raisins, berries, and pumpkin seeds.",
    highlights: ["Ready to gift or snack", "Freshly packed assortment"],
  },
];
