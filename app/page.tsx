import { ScrollAnimator } from "@/components/ScrollAnimator";
import { SplashScreen } from "@/components/SplashScreen";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProductCatalog } from "@/components/ProductCatalog";
// import { GiftHampers } from "@/components/GiftHampers";
import { WhySwasthik } from "@/components/WhySwasthik";
import { VisitSection } from "@/components/VisitSection";
import { MobileActionBar } from "@/components/MobileActionBar";

export default function HomePage() {
  return (
    <>
      <SplashScreen />
      <ScrollAnimator />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductCatalog />
        {/* <GiftHampers /> */}
        <WhySwasthik />
      </main>
      <VisitSection />
      <MobileActionBar />
    </>
  );
}
