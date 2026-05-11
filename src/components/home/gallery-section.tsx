"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { galleryCategoryFilters, galleryItems } from "@/data/gallery";

export function GallerySection() {
  const [filter, setFilter] = useState<(typeof galleryCategoryFilters)[number]>("All");
  const [active, setActive] = useState<number | null>(null);

  const displayList = useMemo(
    () => (filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter]
  );

  const activeIndex = active === null ? -1 : displayList.findIndex((g) => g.id === active);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight" && displayList.length > 0) {
        setActive(displayList[(activeIndex + 1) % displayList.length].id);
      }
      if (event.key === "ArrowLeft" && displayList.length > 0) {
        setActive(displayList[(activeIndex - 1 + displayList.length) % displayList.length].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, activeIndex, displayList]);

  return (
    <section className="container-px py-16">
      <h2 className="text-3xl font-semibold text-primary">Gallery</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {galleryCategoryFilters.map((c) => (
          <Button
            key={c}
            onClick={() => {
              setFilter(c);
              setActive(null);
            }}
            className={filter === c ? "" : "border border-primary/20 bg-white text-primary"}
          >
            {c}
          </Button>
        ))}
      </div>
      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {displayList.map((g) => (
          <button key={g.id} type="button" className="mb-4 block w-full overflow-hidden rounded-xl" onClick={() => setActive(g.id)}>
            <Image src={g.src} alt={g.alt} width={800} height={1000} className="w-full transition hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          </button>
        ))}
      </div>
      {active !== null && displayList.length > 0 && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true" aria-label="Gallery image preview">
          <button type="button" className="absolute right-6 top-6 text-white" onClick={() => setActive(null)} aria-label="Close">
            <X />
          </button>
          <button
            type="button"
            className="absolute left-6 text-white"
            onClick={() => setActive(displayList[(activeIndex - 1 + displayList.length) % displayList.length].id)}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>
          <Image
            src={displayList.find((g) => g.id === active)?.src ?? displayList[0].src}
            alt={displayList.find((g) => g.id === active)?.alt ?? "Gallery preview"}
            width={1200}
            height={900}
            className="max-h-[85vh] w-auto rounded-2xl object-contain"
            sizes="100vw"
          />
          <button
            type="button"
            className="absolute right-6 text-white"
            onClick={() => setActive(displayList[(activeIndex + 1) % displayList.length].id)}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}
