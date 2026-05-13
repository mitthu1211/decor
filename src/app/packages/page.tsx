import { PackagesSection } from "@/components/sections";

export const metadata = {
  title: "Packages | KSS Creations",
  description: "Choose from Basic, Premium and Royal decoration packages."
};

export default function PackagesPage() {
  return <div className="pt-20"><PackagesSection /></div>;
}
