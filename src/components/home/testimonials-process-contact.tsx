"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import ContactForm from "@/components/home/contact-form";

export function TestimonialsProcessContact() {
  const testimonials = [
    "Wedding was stunning and exactly as discussed.",
    "Amazing budget package with premium finishing.",
    "Very professional team and perfect timing."
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((v) => (v + 1) % testimonials.length), 3500);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="container-px py-16">
      <h2 className="text-3xl font-semibold text-primary">Testimonials</h2>
      <div className="mt-6 rounded-2xl border border-primary/10 bg-white p-5">
        <motion.p key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-accent">
          ★★★★★
        </motion.p>
        <motion.p key={`txt-${index}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-sm">
          {testimonials[index]}
        </motion.p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)} aria-label="Previous" className="rounded-full border p-2">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={() => setIndex((index + 1) % testimonials.length)} aria-label="Next" className="rounded-full border p-2">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <h2 className="mt-12 text-3xl font-semibold text-primary">Our Process</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-5">
        {["Consultation", "Theme Selection", "Planning", "Decoration Setup", "Event Execution"].map((s, i) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-primary/10 bg-white p-4 text-sm"
          >
            <span className="font-semibold text-primary">{i + 1}.</span> {s}
          </motion.li>
        ))}
      </ol>

      <h2 className="mt-12 text-3xl font-semibold text-primary">Contact</h2>
      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <ContactForm />
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="font-semibold text-primary">Kalyani Borse</p>
          <p className="mt-2">Phone: 8482888104</p>
          <div className="mt-4 h-52 rounded-xl bg-slate-100 p-4 text-sm text-slate-500">Google Maps Placeholder</div>
        </div>
      </div>
    </section>
  );
}
