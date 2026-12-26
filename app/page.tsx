import { ScrollAnimator } from "@/components/ScrollAnimator";
import { SplashScreen } from "@/components/SplashScreen";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ChooseNeed } from "@/components/ChooseNeed";
import { ProductCatalog } from "@/components/ProductCatalog";
// import { GiftHampers } from "@/components/GiftHampers";
import { WhySwasthik } from "@/components/WhySwasthik";
import { VisitSection } from "@/components/VisitSection";
import { MobileActionBar } from "@/components/MobileActionBar";

function NextStep({ href, label, className }: { href: string; label: string; className: string }) {
  return (
    <div className={`pb-12 text-center ${className}`}>
      <a href={href} className="inline-block rounded-full border border-[#053319] px-6 py-3 text-sm font-bold text-[#053319] hover:bg-[#053319] hover:text-[#F3D06B]">
        {label}
      </a>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <SplashScreen />
      <ScrollAnimator />
      <div aria-hidden="true" className="gold-thread" />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ChooseNeed />
        <ProductCatalog />
        <NextStep href="#why-swasthik" label="Why buy from us" className="bg-[#FDFBF2]" />
        {/* <GiftHampers /> */}
        <WhySwasthik />
        <NextStep href="#visit" label="Visit or order" className="bg-[#F5EBD0]" />
      </main>
      <VisitSection />
      <MobileActionBar />
    </>
  );
}
