import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import GuideSection from "../components/sections/GuideSection";
import Companies from "../components/sections/Companies";
import CtaSection from "../components/sections/CtaSection";
import Contact from "../components/sections/Contact";
import Footer from "../components/layout/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#000000] font-sans text-[#FFFFFF] antialiased">
      <Hero />
      <Features />
      <GuideSection />
      <Companies />
      <CtaSection />
      <Contact />
      <Footer />
    </div>
  );
}
