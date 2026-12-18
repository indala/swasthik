"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle, Check } from "lucide-react";
import {
  PRODUCTS,
  PACK_SIZES,
  STORE_INFO,
  buildWhatsAppUrl,
  type PackSize,
} from "@/lib/store";

type FilterCategory = "All" | "Nuts" | "Dried Fruits";

export function ProductCatalog() {
  const [selectedPack, setSelectedPack] = useState<PackSize>("500g");
  const [category, setCategory] = useState<FilterCategory>("All");

  const filteredProducts =
    category === "All"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === category);

  return (
    <section id="collection" className="bg-[#FDFBF2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="animate-on-scroll [animation:animationIn_0.7s_ease-out_0.05s_both] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#6E3F1D]">
              Signature Collection
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#053319] sm:text-4xl">
              Six Essentials, Hand-Graded Daily
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#1A1A14]/75 sm:text-base">
              Pick your preferred pack size below and tap to ask today&apos;s
              rate or place an order directly with {STORE_INFO.owner} on
              WhatsApp.
            </p>
          </div>

          {/* Controls: Category Filter + Pack Size Selector */}
          <div className="flex flex-col gap-3 sm:items-end">
            <div
              role="group"
              aria-label="Filter by category"
              className="inline-flex rounded-full border border-[#D4AF37]/40 bg-[#F5EBD0]/70 p-1"
            >
              {(["All", "Nuts", "Dried Fruits"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    category === cat
                      ? "bg-[#053319] text-[#F3D06B]"
                      : "text-[#1A1A14]/80 hover:text-[#053319]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Select pack size"
              className="flex flex-wrap items-center gap-1.5"
            >
              <span className="mr-1 text-xs font-semibold text-[#6E3F1D]">
                Pack size:
              </span>
              {PACK_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedPack(size)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    selectedPack === size
                      ? "border-[#053319] bg-[#053319] text-[#FDFBF2]"
                      : "border-[#D4AF37]/50 bg-white text-[#1A1A14]/80 hover:border-[#053319]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="animate-on-scroll [animation:animationIn_0.7s_ease-out_0.12s_both] mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const orderLink = buildWhatsAppUrl(
              `Hi ${STORE_INFO.owner}, please share today's rate and availability for ${selectedPack} of ${product.name} (${product.localName}) at ${STORE_INFO.name} ${STORE_INFO.subtitle}.`
            );

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EBD0]">
                  <Image
                    src={product.image}
                    alt={`${product.name} (${product.localName}) — ${product.grade}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#053319]/90 px-3 py-1 text-[11px] font-semibold text-[#F3D06B] backdrop-blur-sm">
                    {product.grade}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold text-[#053319]">
                      {product.name}
                    </h3>
                    <span className="text-xs font-medium text-[#6E3F1D]">
                      {product.localName}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#1A1A14]/75">
                    {product.description}
                  </p>

                  <ul className="mb-5 mt-3.5 space-y-1.5">
                    {product.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs font-medium text-[#1A1A14]/80"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#5EA832]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#F5EBD0] pt-4">
                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-[#6E3F1D]">
                        Selected Pack
                      </span>
                      <span className="text-sm font-bold text-[#053319]">
                        {selectedPack} · Today&apos;s Rate
                      </span>
                    </div>

                    <a
                      href={orderLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#053319] px-4 py-2 text-xs font-semibold text-[#F3D06B] transition-colors hover:bg-[#0A4A26]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Ask / Order</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
