import AboutSection from "@/components/AboutSection";
import B2BSection from "@/components/B2BSection";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";

export default function Home() {
  return (
    <>
      <ProductsSection />
      <Hero />
      <AboutSection />
      <B2BSection />
      <ContactSection />
    </>
  );
}
