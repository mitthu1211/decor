import { AboutSection, WhyChooseSection } from "@/components/sections";

export const metadata = {
  title: "About | KSS Creations",
  description: "Learn about our affordable premium event decoration services."
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <AboutSection />
      <WhyChooseSection />
    </div>
  );
}
