import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import FloatingWhatsapp from "@/components/layout/floating-whatsapp";

export const metadata: Metadata = {
  title: "KS Budget Friendly Event Management Decoration",
  description: "Premium event decoration at affordable pricing for weddings and celebrations.",
  keywords: [
    "event management",
    "wedding decoration",
    "haldi decoration",
    "mehendi setup",
    "budget friendly decorators"
  ],
  openGraph: {
    title: "KS Budget Friendly Event Management Decoration",
    description: "Beautiful setups, memorable moments, unbeatable prices.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "KS Budget Friendly Event Management Decoration",
    telephone: "+91-8482888104",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8482888104",
      contactType: "customer service"
    },
    areaServed: "India",
    priceRange: "₹₹",
    description: "Affordable premium event decoration for wedding and celebration events."
  };

  return (
    <html lang="en">
      <body>
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsapp />
      </body>
    </html>
  );
}
