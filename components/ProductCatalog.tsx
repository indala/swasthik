"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  MessageCircle,
  Plus,
  Minus,
  ShoppingBag,
  Trash2,
  X,
  ChevronUp,
  ChevronDown,
  Info,
} from "lucide-react";
import {
  PRODUCTS,
  PACK_SIZES,
  STORE_INFO,
  buildWhatsAppUrl,
  buildOrderBagWhatsAppUrl,
  type PackSize,
  type ProductCategory,
  type ProductItem,
  type OrderBagItem,
} from "@/lib/store";

type FilterCategory = "All" | ProductCategory;

const FILTER_CATEGORIES: FilterCategory[] = [
  "All",
  "Nuts",
  "Dried Fruits",
  "Seeds",
  "Berries",
  "Chocolates",
  "Mixes & Jars",
];

const PACK_SHORT_LABEL: Record<PackSize, string> = {
  "250g": "250g",
  "500g": "500g",
  "1kg": "1kg",
  "Bulk (5kg+)": "5kg+",
};

function makeBagKey(productId: string, packSize: PackSize): string {
  return `${productId}__${packSize}`;
}

export function ProductCatalog() {
  const [category, setCategory] = useState<FilterCategory | "Pick">("All");
  const [pick, setPick] = useState<{ label: string; ids: string[] }>({ label: "", ids: [] });

  useEffect(() => {
    const onPick = (event: Event) => {
      setPick((event as CustomEvent<{ label: string; ids: string[] }>).detail);
      setCategory("Pick");
    };
    window.addEventListener("swasthik:pick", onPick);
    return () => window.removeEventListener("swasthik:pick", onPick);
  }, []);
  const [selectedPacks, setSelectedPacks] = useState<Record<string, PackSize>>(
    () =>
      Object.fromEntries(PRODUCTS.map((p) => [p.id, "500g" as PackSize]))
  );
  const [bag, setBag] = useState<Record<string, OrderBagItem>>({});
  const [isBagOpen, setIsBagOpen] = useState(false);

  const filteredProducts =
    category === "Pick"
      ? PRODUCTS.filter((item) => pick.ids.includes(item.id))
      : category === "All"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === category);

  const bagItems = Object.values(bag);
  const totalPacks = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const getPackFor = (productId: string): PackSize =>
    selectedPacks[productId] ?? "500g";

  const handleSelectPack = (productId: string, size: PackSize) => {
    setSelectedPacks((prev) => ({ ...prev, [productId]: size }));
  };

  const handleAdd = (product: ProductItem, packSize: PackSize) => {
    const key = makeBagKey(product.id, packSize);
    setBag((prev) => {
      const existing = prev[key];
      return {
        ...prev,
        [key]: existing
          ? { ...existing, quantity: existing.quantity + 1 }
          : {
              productId: product.id,
              name: product.name,
              localName: product.localName,
              packSize,
              quantity: 1,
            },
      };
    });
  };

  const handleDecrement = (productId: string, packSize: PackSize) => {
    const key = makeBagKey(productId, packSize);
    setBag((prev) => {
      const existing = prev[key];
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return {
        ...prev,
        [key]: { ...existing, quantity: existing.quantity - 1 },
      };
    });
  };

  const handleRemove = (productId: string, packSize: PackSize) => {
    const key = makeBagKey(productId, packSize);
    setBag((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleClearBag = () => {
    setBag({});
    setIsBagOpen(false);
  };

  const categoryCounts: Record<FilterCategory, number> = {
    All: PRODUCTS.length,
    Nuts: PRODUCTS.filter((p) => p.category === "Nuts").length,
    "Dried Fruits": PRODUCTS.filter((p) => p.category === "Dried Fruits").length,
    Seeds: PRODUCTS.filter((p) => p.category === "Seeds").length,
    Berries: PRODUCTS.filter((p) => p.category === "Berries").length,
    Chocolates: PRODUCTS.filter((p) => p.category === "Chocolates").length,
    "Mixes & Jars": PRODUCTS.filter((p) => p.category === "Mixes & Jars").length,
  };

  return (
    <section id="collection" className="relative bg-[#FDFBF2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="animate-on-scroll [animation:animationIn_0.4s_ease-out_0.05s_both] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#6E3F1D]">
              Our Range
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#053319] sm:text-4xl">
              Everyday Dry Fruits &amp; Nuts
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#1A1A14]/75 sm:text-base">
              Pick a pack size right on each item and add everything you need to
              send one combined inquiry on WhatsApp—or message directly for a
              single item.
            </p>
            <div className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#F5EBD0]/65 px-3 py-1 text-xs font-medium text-[#6E3F1D]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#053319]" />
              <span>Rates change daily with market stock; confirmed on WhatsApp.</span>
            </div>
          </div>

          {/* Controls: Category Filter + Order Bag Trigger */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-[#D4AF37]/40 bg-[#F5EBD0]/75 p-1.5 sm:rounded-full"
            >
              {FILTER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    category === cat
                      ? "bg-[#053319] text-[#F3D06B] shadow-sm"
                      : "text-[#1A1A14]/80 hover:text-[#053319]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      category === cat
                        ? "text-[#F3D06B]/80"
                        : "text-[#6E3F1D]/70"
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              ))}
            </div>

            {totalPacks > 0 && (
              <button
                type="button"
                onClick={() => setIsBagOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#053319] bg-[#053319] px-4 py-2 text-xs font-semibold text-[#F3D06B] transition-colors hover:bg-[#0A4A26]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Order List ({totalPacks})</span>
              </button>
            )}
          </div>
        </div>

        {category === "Pick" && (
          <p role="status" className="mt-6 text-sm font-semibold text-[#053319]">
            Showing: {pick.label}.{" "}
            <button type="button" onClick={() => setCategory("All")} className="underline">
              Show all
            </button>
          </p>
        )}

        {/* Product Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, i) => {
            const activePack = getPackFor(product.id);
            const activeKey = makeBagKey(product.id, activePack);
            const activeQty = bag[activeKey]?.quantity ?? 0;

            const singleItemLink = buildWhatsAppUrl(
              `Hi, please share today's rate and availability for ${activePack} of ${product.name} (${product.localName}) at ${STORE_INFO.name} ${STORE_INFO.subtitle}.`
            );

            return (
              <div
                key={`${category}-${product.id}`}
                style={{ animationDelay: `${(i % 3) * 0.06}s` }}
                className="animate-on-scroll [animation:animationIn_0.4s_ease-out_both] grid"
              >
              <article
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#D4AF37]/80 hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EBD0]">
                  <Image
                    src={product.image}
                    alt={`${product.name} (${product.localName}) — ${product.grade}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#053319]/40 to-transparent"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-[#F3D06B]/30 bg-[#053319]/90 px-3 py-1 text-[11px] font-semibold text-[#F3D06B] backdrop-blur-sm">
                    {product.grade}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold text-[#053319]">
                      {product.name}
                    </h3>
                    <span className="text-xs font-medium text-[#6E3F1D]">
                      {product.localName}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#1A1A14]/75">
                    {product.description}
                  </p>

                  {/* Compact Quality Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.highlights.map((point) => (
                      <span
                        key={point}
                        className="rounded-md bg-[#F5EBD0]/75 px-2 py-0.5 text-[11px] font-medium text-[#053319]/90"
                      >
                        {point}
                      </span>
                    ))}
                  </div>

                  {/* Per-card Pack Selector & Actions */}
                  <div className="mt-auto pt-4">
                    <div className="border-t border-[#F5EBD0] pt-3.5">
                      <div className="mb-2 flex items-center justify-between text-[11px]">
                        <span className="font-semibold uppercase tracking-[0.12em] text-[#6E3F1D]">
                          Pack Size
                        </span>
                        <span className="font-medium text-[#1A1A14]/60">
                          {activePack}
                        </span>
                      </div>

                      <div
                        role="group"
                        aria-label={`Select pack size for ${product.name}`}
                        className="grid grid-cols-4 gap-1.5"
                      >
                        {PACK_SIZES.map((size) => {
                          const isSelected = activePack === size;
                          const inBagQty =
                            bag[makeBagKey(product.id, size)]?.quantity ?? 0;

                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSelectPack(product.id, size)}
                              className={`relative rounded-lg border py-1.5 text-xs font-semibold transition-colors ${
                                isSelected
                                  ? "border-[#053319] bg-[#053319] text-[#F3D06B]"
                                  : "border-[#D4AF37]/40 bg-[#FDFBF2] text-[#1A1A14]/80 hover:border-[#053319]/60"
                              }`}
                            >
                              {PACK_SHORT_LABEL[size]}
                              {inBagQty > 0 && (
                                <span
                                  aria-label={`${inBagQty} in order list`}
                                  className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#5EA832] px-1 text-[9px] font-bold text-white"
                                >
                                  {inBagQty}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-3.5 flex items-center gap-2">
                      {activeQty === 0 ? (
                        <button
                          type="button"
                          onClick={() => handleAdd(product, activePack)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#053319] px-4 py-2.5 text-xs font-semibold text-[#F3D06B] transition-colors hover:bg-[#0A4A26]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add {PACK_SHORT_LABEL[activePack]}</span>
                        </button>
                      ) : (
                        <div className="inline-flex flex-1 items-center justify-between rounded-full border border-[#053319] bg-[#053319] p-1 text-[#F3D06B]">
                          <button
                            type="button"
                            onClick={() =>
                              handleDecrement(product.id, activePack)
                            }
                            aria-label={`Remove one ${activePack} ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-[#0A4A26]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="text-xs font-bold tabular-nums">
                            {activeQty} × {PACK_SHORT_LABEL[activePack]}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAdd(product, activePack)}
                            aria-label={`Add one more ${activePack} ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-[#0A4A26]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}

                      <a
                        href={singleItemLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Ask rate for ${activePack} ${product.name} on WhatsApp`}
                        aria-label={`Ask rate for ${activePack} ${product.name} on WhatsApp`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#FDFBF2] text-[#053319] transition-colors hover:border-[#053319] hover:bg-[#F5EBD0]"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
              </div>
            );
          })}
        </div>

        {/* Helpful Wholesale Note */}
        <p className="mt-8 text-center text-xs text-[#6E3F1D]">
          Looking for items not listed here (figs, apricots, seeds, or mixed dry
          fruits)? Ask us directly on{" "}
          <a
            href={buildWhatsAppUrl(
              `Hi ${STORE_INFO.name} ${STORE_INFO.subtitle}, I'd like to check availability for dry fruits and nuts.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#053319] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#0A4A26]"
          >
            WhatsApp
          </a>{" "}
          for today&apos;s full counter stock.
        </p>
      </div>

      {/* Floating Multi-Item Order List Bar & Expandable Drawer */}
      {totalPacks > 0 && (
        <div className="fixed inset-x-0 bottom-[4.5rem] z-40 px-3 sm:px-6 md:bottom-5">
          <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#D4AF37]/60 bg-[#053319]/98 text-[#FDFBF2] shadow-2xl shadow-black/40 backdrop-blur-md">
            {/* Expandable Summary Drawer */}
            {isBagOpen && (
              <div className="max-h-72 overflow-y-auto border-b border-[#D4AF37]/25 px-4 py-3.5 sm:px-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-[#F3D06B]">
                    Your Order List
                  </h3>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleClearBag}
                      className="text-xs font-medium text-[#FDFBF2]/70 underline underline-offset-2 transition-colors hover:text-[#F3D06B]"
                    >
                      Clear all
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsBagOpen(false)}
                      aria-label="Close order list"
                      className="rounded-full p-1 text-[#FDFBF2]/75 transition-colors hover:bg-[#0A4A26] hover:text-[#FDFBF2]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <ul className="divide-y divide-[#D4AF37]/15">
                  {bagItems.map((item) => {
                    const product = PRODUCTS.find((p) => p.id === item.productId);
                    return (
                      <li
                        key={makeBagKey(item.productId, item.packSize)}
                        className="flex items-center justify-between gap-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#FDFBF2]">
                            {item.name}{" "}
                            <span className="font-normal text-[#F3D06B]/85">
                              ({item.packSize})
                            </span>
                          </p>
                          <p className="text-[11px] text-[#FDFBF2]/65">
                            {item.localName}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <div className="inline-flex items-center rounded-full border border-[#D4AF37]/35 bg-[#0A4A26]/70">
                            <button
                              type="button"
                              onClick={() =>
                                handleDecrement(item.productId, item.packSize)
                              }
                              aria-label={`Decrease quantity of ${item.name} ${item.packSize}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-[#F3D06B] hover:bg-[#0A4A26]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                product && handleAdd(product, item.packSize)
                              }
                              aria-label={`Increase quantity of ${item.name} ${item.packSize}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-[#F3D06B] hover:bg-[#0A4A26]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleRemove(item.productId, item.packSize)
                            }
                            aria-label={`Remove ${item.name} ${item.packSize}`}
                            className="rounded-full p-1.5 text-[#FDFBF2]/55 transition-colors hover:bg-[#0A4A26] hover:text-[#F3D06B]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Compact Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
              <button
                type="button"
                onClick={() => setIsBagOpen((open) => !open)}
                className="flex min-w-0 items-center gap-2.5 text-left"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0A4A26] text-[#F3D06B]">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-sm font-bold text-[#FDFBF2]">
                    <span>
                      {totalPacks} {totalPacks === 1 ? "pack" : "packs"} selected
                    </span>
                    {isBagOpen ? (
                      <ChevronDown className="h-3.5 w-3.5 text-[#F3D06B]" />
                    ) : (
                      <ChevronUp className="h-3.5 w-3.5 text-[#F3D06B]" />
                    )}
                  </p>
                  <p className="truncate text-[11px] text-[#FDFBF2]/70">
                    {bagItems.length}{" "}
                    {bagItems.length === 1 ? "selection" : "selections"} · Tap to{" "}
                    {isBagOpen ? "hide" : "review"}
                  </p>
                </div>
              </button>

              <a
                href={buildOrderBagWhatsAppUrl(bagItems)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#053319] transition-colors hover:bg-[#F3D06B] sm:px-5"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Send on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
