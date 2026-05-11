"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const heroImage =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80&sig=0";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28">
      <Image fill src={heroImage} alt="Elegant event setup" className="object-cover" />
      <div className="absolute inset-0 bg-primary/70" />
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="container-px relative z-10 py-32 text-center text-white"
      >
        <h1 className="text-4xl font-bold sm:text-6xl">Beautiful Setups. Memorable Moments. Unbeatable Prices.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
          We make every occasion special without stretching your budget.
        </p>
        <div className="mt-8 flex justify-center gap-4">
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
