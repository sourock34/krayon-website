import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { VendorManagement } from "@/components/sections/VendorManagement";
import { Analytics } from "@/components/sections/Analytics";
import { Consulting } from "@/components/sections/Consulting";
import { CommodityIntel } from "@/components/sections/CommodityIntel";
import { CostSimulator } from "@/components/sections/CostSimulator";
import { Training } from "@/components/sections/Training";
import { Plans } from "@/components/sections/Plans";
import { Testimonials } from "@/components/sections/Testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <VendorManagement />
      <Analytics />
      <Consulting />
      <CommodityIntel />
      <CostSimulator />
      <Training />
      <Plans />
      <Testimonials />
    </>
  );
}
