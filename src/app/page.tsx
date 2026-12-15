import NavbarAndHero from "@/components/NavbarAndHero";
import VideoScrubShowcase from "@/components/VideoScrubShowcase";
import ArchitectureFeatures from "@/components/ArchitectureFeatures";
import ShopSection from "@/components/ShopSection";
import SpecsAndCTA from "@/components/SpecsAndCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-[#d8dde4]">
      <NavbarAndHero />
      <VideoScrubShowcase />
      <ArchitectureFeatures />
      <ShopSection />
      <SpecsAndCTA />
    </main>
  );
}
