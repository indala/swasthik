import { Award, Scale, PackageCheck, MapPin } from "lucide-react";

const PILLARS = [
  {
    icon: Award,
    title: "Hand-Graded Quality",
    description:
      "Every batch of almonds, cashews, pistachios, walnuts, raisins, and dates is checked for size, crunch, and freshness.",
  },
  {
    icon: PackageCheck,
    title: "Hygienic Airtight Packing",
    description:
      "Sealed cleanly to lock in natural aroma and crunch—safe from humidity along the Visakhapatnam coast.",
  },
  {
    icon: Scale,
    title: "Honest Digital Weights",
    description:
      "Accurate 250g, 500g, 1kg, and bulk packs weighed transparently right at our Gajuwaka counter.",
  },
  {
    icon: MapPin,
    title: "Neighborhood Trust",
    description:
      "Walk into our Kanithi Road store or message Lokesh directly for fast local pickup and Gajuwaka orders.",
  },
];

export function WhySwasthik() {
  return (
    <section id="why-swasthik" className="bg-[#F5EBD0] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="animate-on-scroll [animation:animationIn_0.7s_ease-out_0.05s_both] max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#6E3F1D]">
            Why Families Choose Us
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#053319] sm:text-4xl">
            Freshness Sealed, Quality Guaranteed
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            const delay = `${0.08 * (index + 1)}s`;
            return (
              <div
                key={pillar.title}
                style={{ animationDelay: delay }}
                className="animate-on-scroll [animation:animationIn_0.65s_ease-out_both] rounded-2xl border border-[#D4AF37]/40 bg-[#FDFBF2] p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#053319] text-[#F3D06B]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#053319]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1A1A14]/75">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
