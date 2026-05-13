"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { heroBackgroundImage } from "@/data/gallery";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28">
      <Image fill src={heroBackgroundImage} alt="Elegant wedding and event decoration" className="object-cover" priority sizes="100vw" />
      <div className="absolute inset-0 bg-primary/70" />
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="container-px relative z-10 py-32 text-center text-white"
      >
        <div className="flex flex-col items-center justify-center">
          {/* Logo Image */}
          <Image src="/logo.png" alt="KSS Creations Logo" width={200} height={200} className="drop-shadow-2xl mb-8 rounded-full" priority />

          <h1 className="text-5xl font-bold sm:text-7xl text-accent drop-shadow-md font-serif tracking-widest uppercase">KSS CREATIONS</h1>
          
          {/* Pearl Separator */}
          <div className="flex items-center gap-1 my-4 opacity-80">
            {[...Array(15)].map((_, i) => (
              <div key={i} className={`rounded-full bg-gradient-to-br from-white to-accent/40 ${i === 7 ? 'w-3 h-3' : 'w-2 h-2'}`} />
            ))}
          </div>

          <h2 className="text-2xl font-medium tracking-[0.2em] sm:text-4xl text-accent/90 uppercase font-serif">PARTY & EVENTS</h2>
          
          <p className="mx-auto mt-6 max-w-2xl text-2xl text-accent/90 font-serif drop-shadow-sm lowercase tracking-wide">
            imagination meets reality
          </p>
          
          <p className="mx-auto mt-12 max-w-2xl text-3xl text-accent italic font-serif drop-shadow-sm">
            DM for order
          </p>
        </div>
        <div className="mt-12 flex justify-center gap-4">
          <Link href="/contact">
            <Button variant="gold">Book Consultation</Button>
          </Link>
          <Link href="/gallery">
            <Button variant="outline">View Gallery</Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
