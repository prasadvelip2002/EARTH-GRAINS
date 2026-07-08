import { HeroSection } from "@/components/sections/hero";
import { CertificationsSection } from "@/components/sections/certifications";
import { ProductsSection } from "@/components/sections/products";
import { StatisticsSection } from "@/components/sections/statistics";
import { GalleryMarquee } from "@/components/sections/gallery-marquee";
import { TrustSection } from "@/components/sections/trust";
import { AboutSection } from "@/components/sections/about";
import { ProcessSection } from "@/components/sections/process";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta";
import { FAQSection } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CertificationsSection />
      <ProductsSection />
      <StatisticsSection />
      <GalleryMarquee />
      <TrustSection />
      <AboutSection />
      <ProcessSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </>
  );
}
