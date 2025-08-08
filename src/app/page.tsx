import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import FeatureGrid from "@/components/feature-grid";
import Showcase from "@/components/showcase";
import { CTA, Footer } from "@/components/cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureGrid />
        <Showcase />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
