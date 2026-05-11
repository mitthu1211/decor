import { Card } from "@/components/ui/card";
import { stats } from "@/data/site";

export function AboutSection() {
  return (
    <section className="container-px py-16">
      <h2 className="text-3xl font-semibold text-primary">Affordable Premium Decorators</h2>
      <p className="mt-4 max-w-3xl text-slate-700">
        We deliver creative setups, a professional team, on-time delivery, customized themes and budget-friendly packages for memorable celebrations.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="glass p-5 text-center">
            <p className="text-3xl font-bold text-primary">{s.value}</p>
            <p className="mt-1 text-sm text-slate-600">{s.label}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
