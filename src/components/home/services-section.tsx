import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { services } from "@/data/site";
import { getServiceImage } from "@/data/gallery";

export function ServicesSection() {
  return (
    <section className="container-px py-16">
      <h2 className="text-3xl font-semibold text-primary">Our Services</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((title) => (
          <Card key={title} className="group p-5 transition hover:-translate-y-1 hover:shadow-glow">
            <div className="mb-4 h-40 overflow-hidden rounded-xl">
              <Image
                src={getServiceImage(title)}
                alt={`${title} inspiration`}
                width={600}
                height={350}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <h3 className="text-lg font-semibold text-primary">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">Luxury-inspired decor with budget-friendly execution.</p>
            <p className="mt-3 text-sm font-semibold text-rose">Starting ₹12,999</p>
            <Button className="mt-4" variant="default">
              View Details
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
