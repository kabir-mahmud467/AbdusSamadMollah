import AboutSection from "@/components/AboutSection";
import CommitmentsSection from "@/components/CommitmentsSection";
import FaqSection from "@/components/FaqSection";
import GallerySection from "@/components/GallerySection";
import Hero from "@/components/Hero";
import JoinSection from "@/components/JoinSection";
import QuoteBand from "@/components/QuoteBand";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SloganMarquee from "@/components/SloganMarquee";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <StructuredData />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <SloganMarquee />
        <AboutSection />
        <QuoteBand />
        <CommitmentsSection />
        <GallerySection />
        <JoinSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
