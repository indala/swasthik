"use client";

import { PRODUCTS } from "@/lib/store";
import { FruitBackdrop } from "@/components/FruitBackdrop";

const NEEDS = [
  {
    title: "Daily health and snacking",
    line: "A handful for mornings, tiffin boxes and evenings.",
    ids: ["almonds", "walnuts", "pistachios", "dates", "anjeer", "mixed-dry-fruits-jar"],
    paths: ["M8 34h48c-2 14-12 20-24 20S10 48 8 34Z", "M32 34C30 22 36 12 50 10c0 14-7 21-18 24", "M32 34c2-8 6-13 12-18"],
  },
  {
    title: "Cooking and sweets",
    line: "For payasam, curries, biryani and festival sweets.",
    ids: ["cashews", "raisins", "watermelon-seeds", "muskmelon-seeds"],
    paths: ["M14 28h36v18a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8Z", "M8 28h48", "M24 20c-4-4 4-7 0-12", "M38 20c-4-4 4-7 0-12"],
  },
  {
    title: "Seeds, berries and treats",
    line: "Toppings for oats and salads, and sugar-free bites.",
    ids: ["pumpkin-seeds", "sunflower-seeds", "berries", "sugar-free-chocolates"],
    paths: ["M20 30c8 6 10 18 0 24-10-6-8-18 0-24Z", "M44 32a11 11 0 1 0 .1 0Z", "M44 32c0-10-6-18-16-20", "M34 14c4-8 14-8 18-4-4 8-12 8-18 4Z"],
  },
];

export function ChooseNeed() {
  const show = (label: string, ids: string[]) => {
    window.dispatchEvent(new CustomEvent("swasthik:pick", { detail: { label, ids } }));
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="choose" className="bg-[#F5EBD0] py-16 sm:py-20">
      <FruitBackdrop />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-bold text-[#053319] sm:text-4xl">
          What are you shopping for?
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {NEEDS.map((need, i) => {
            const names = PRODUCTS.filter((p) => need.ids.includes(p.id)).map((p) => p.name);
            return (
              <div
                key={need.title}
                style={{ animationDelay: `${i * 0.08}s` }}
                className="animate-on-scroll need-card flex flex-col items-center rounded-t-full rounded-b-2xl border border-[#D4AF37]/50 bg-[#FDFBF2] px-6 pb-6 pt-10 text-center [animation:animationIn_0.4s_ease-out_both]"
              >
                <svg viewBox="0 0 64 64" aria-hidden="true" className="h-20 w-20 fill-none stroke-[#B8901F] stroke-2" strokeLinecap="round" strokeLinejoin="round">
                  {need.paths.map((d) => (
                    <path key={d} d={d} pathLength={1} />
                  ))}
                </svg>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#053319]">{need.title}</h3>
                <p className="mt-2 text-sm text-[#1A1A14]/75">{need.line}</p>
                <p className="mt-3 text-xs font-medium text-[#6E3F1D]">
                  {names.slice(0, 4).join(", ")}
                  {names.length > 4 && ` + ${names.length - 4} more`}
                </p>
                <div className="mt-auto pt-5">
                  <button type="button" onClick={() => show(need.title, need.ids)} className="rounded-full bg-[#053319] px-6 py-3 text-sm font-bold text-[#F3D06B] hover:bg-[#0A4A26]">
                    See these
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
