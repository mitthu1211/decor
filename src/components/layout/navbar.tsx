"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, PhoneCall } from "lucide-react";
import { navLinks } from "@/data/site";
import ThemeToggle from "@/components/layout/theme-toggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 z-50 w-full ${scrolled ? "glass" : "bg-transparent"}`}>
      <nav className="container-px flex h-16 items-center justify-between">
        <Link href="/" className="font-semibold text-primary">
          KS Budget Friendly Event Management Decoration
        </Link>
        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Open menu">
          <Menu />
        </button>
        <div className="hidden items-center gap-5 md:flex">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm hover:text-accent">
              {item.label}
            </Link>
          ))}
          <a href="tel:8482888104" className="rounded-full bg-primary px-4 py-2 text-sm text-white">
            <PhoneCall className="mr-2 inline h-4 w-4" /> Call
          </a>
          <ThemeToggle />
        </div>
      </nav>
      {open && (
        <div className="glass container-px flex flex-col gap-3 pb-4 md:hidden">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      )}
    </header>
  );
}
