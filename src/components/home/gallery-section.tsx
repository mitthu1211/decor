"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const gallery = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  category: i % 3 === 0 ? "Wedding" : i % 3 === 1 ? "Mehendi" : "Birthday",
  src: `https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80&sig=${i}`
}));

export function GallerySection() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const categories = ["All", "Wedding", "Mehendi", "Birthday"];
  const filtered = useMemo(
    () => gallery.filter((g) => filter === "All" || g.category === filter),
    [filter]
  );
  const activeIndex = active === null ? -1 : gallery.findIndex((g) => g.id === active);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive(gallery[(activeIndex + 1) % gallery.length].id);
      if (event.key === "ArrowLeft") setActive(gallery[(activeIndex - 1 + gallery.length) % gallery.length].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, activeIndex]);

  return (
    <section className="container-px py-16">
      <h2 className="text-3xl font-semibold text-primary">Gallery</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Button
            key={c}
            onClick={() => setFilter(c)}
            className={filter === c ? "" : "border border-primary/20 bg-white text-primary"}
          >
            {c}
          </Button>
        ))}
      </div>
      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((g) => (
          <button key={g.id} className="mb-4 block w-full overflow-hidden rounded-xl" onClick={() => setActive(g.id)}>
            <Image src={g.src} alt="Event decoration" width={800} height={1000} className="w-full transition hover:scale-105" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true" aria-label="Gallery image preview">
          <button className="absolute right-6 top-6 text-white" onClick={() => setActive(null)} aria-label="Close">
            <X />
          </button>
          <button className="absolute left-6 text-white" onClick={() => setActive(gallery[(activeIndex - 1 + gallery.length) % gallery.length].id)} aria-label="Previous image">
            <ChevronLeft />
          </button>
          <Image
            src={gallery.find((g) => g.id === active)?.src || gallery[0].src}
            alt="Gallery preview"
            width={1200}
            height={900}
            className="max-h-[85vh] w-auto rounded-2xl object-contain"
          />
          <button className="absolute right-6 text-white" onClick={() => setActive(gallery[(activeIndex + 1) % gallery.length].id)} aria-label="Next image">
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}
