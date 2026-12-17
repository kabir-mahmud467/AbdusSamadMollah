import Hero from "@/components/Hero";
import HomeHighlights from "@/components/HomeHighlights";
import SloganMarquee from "@/components/SloganMarquee";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <SloganMarquee />
      <HomeHighlights />
    </>
  );
}
