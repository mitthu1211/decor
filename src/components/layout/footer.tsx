import Link from "next/link";
import { navLinks, services } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-primary/10 bg-primary text-white">
      <div className="container-px grid gap-8 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">KS Budget Friendly Event Management Decoration</h3>
          <p className="mt-2 text-sm text-white/80">Premium experience at affordable pricing.</p>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-white/80 hover:text-accent">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Services</h4>
          <p className="mt-3 text-sm text-white/80">{services.slice(0, 5).join(" • ")}</p>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-white/70">
        © {new Date().getFullYear()} KS Budget Friendly Event Management Decoration. All rights reserved.
      </p>
    </footer>
  );
}
