import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSearch from "@/components/HeroSearch";
import FreeBanner from "@/components/FreeBanner";
import ToolMarquee from "@/components/ToolMarquee";
import ToolGroupSection from "@/components/ToolGroupSection";
import ScrollFeatureRows from "@/components/ScrollFeatureRows";
import ScaleTracker from "@/components/ScaleTracker";
import HomeDeviceSection from "@/components/HomeDeviceSection";
import FeatureCards3D from "@/components/FeatureCards3D";
import PricingSection from "@/components/PricingSection";
import FeedbackCta from "@/components/FeedbackCta";
import Footer from "@/components/Footer";
import HomeGeo, { HomeSchema } from "@/components/HomeGeo";
import WhyChoose from "@/components/WhyChoose";
import BackgroundShapes from "@/components/BackgroundShapes";
import Reveal from "@/components/motion/Reveal";
import ScrollProgress from "@/components/motion/ScrollProgress";
import { toolGroups } from "@/lib/tools-data";

// Canonical for the home page only. Do not move this to layout.tsx: it would make every page without its own canonical point to "/".
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <HomeSchema />
      <ScrollProgress />
      <Navbar />
      {/* isolate + overflow-x-clip keep the soft background shapes behind the content and inside the page width */}
      <div className="relative isolate overflow-x-clip">
        <BackgroundShapes />
        <main id="main-content">
          <HeroSearch />
          <FreeBanner />
          <ToolMarquee />

          <section id="tools" className="container-content space-y-6 py-6">
            {toolGroups.map((group) => (
              <ToolGroupSection key={group.id} group={group} />
            ))}
          </section>

          <ScrollFeatureRows />
          <Reveal>
            <ScaleTracker />
          </Reveal>
          <HomeDeviceSection />
          <FeatureCards3D />
          <PricingSection />
          <FeedbackCta />
          <HomeGeo />
          <WhyChoose />
        </main>
      </div>
      <Footer />
    </>
  );
}
