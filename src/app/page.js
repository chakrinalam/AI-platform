import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureSection from "@/components/FeatureSection";
import PricingSection from "@/components/PricingSection";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <FeatureSection />

      <PricingSection />

      <div id="stories">
        <Testimonials />
      </div>

      <CTA />

      <Footer />

      <BackToTop />
    </main>
  );
}
