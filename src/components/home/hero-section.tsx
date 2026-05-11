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
