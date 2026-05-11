import { AboutSection, WhyChooseSection } from "@/components/sections";

export const metadata = {
  title: "About | KS Budget Friendly Event Management Decoration",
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
