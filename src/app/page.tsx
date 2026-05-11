import {
  AboutSection,
  GallerySection,
  HeroSection,
  PackagesSection,
  ServicesSection,
  TestimonialsProcessContact,
  WhyChooseSection
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <PackagesSection />
      <WhyChooseSection />
      <TestimonialsProcessContact />
    </>
  );
}
