import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import FloatingWhatsapp from "@/components/layout/floating-whatsapp";

export const metadata: Metadata = {
  title: "KSS Creations | Party & Events",
  description: "imagination meets reality - Premium party and event decoration.",
  keywords: [
    "event management",
    "wedding decoration",
    "haldi decoration",
    "mehendi setup",
    "budget friendly decorators"
  ],
  openGraph: {
    title: "KSS Creations | Party & Events",
    description: "imagination meets reality",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "KSS Creations",
    telephone: "+91-8482888104",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8482888104",
      contactType: "customer service"
    },
    areaServed: "India"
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
