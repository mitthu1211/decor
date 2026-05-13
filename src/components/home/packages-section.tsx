import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function PackagesSection() {
  const items = ["Basic Package", "Premium Package", "Royal Package"];

  return (
    <section className="container-px py-16">
      <h2 className="text-3xl font-semibold text-primary">Packages</h2>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {items.map((name) => (
          <Card key={name} className={`p-6 ${name === "Premium Package" ? "border-accent bg-primary text-white shadow-glow" : ""}`}>
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="mt-2 text-sm opacity-90">Decor, lighting, floral setup, stage + customization options included.</p>
            <Button className={`mt-5 w-full ${name === "Premium Package" ? "bg-accent text-primary" : ""}`}>Book Package</Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
