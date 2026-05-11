import { CheckCircle2, Clock, Sparkles, Users, Wallet } from "lucide-react";

export function WhyChooseSection() {
  const points = [
    [Wallet, "Affordable Pricing"],
    [Sparkles, "Creative & Trendy Setups"],
    [Users, "Professional Team"],
    [Clock, "On-Time Delivery"],
    [CheckCircle2, "100% Customer Satisfaction"]
  ] as const;

  return (
    <section className="container-px py-16">
      <h2 className="text-3xl font-semibold text-primary">Why Choose Us</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {points.map(([Icon, label]) => (
          <div key={label} className="glass rounded-xl p-5 text-center">
            <Icon className="mx-auto h-7 w-7 text-accent" />
            <p className="mt-3 text-sm font-medium">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
