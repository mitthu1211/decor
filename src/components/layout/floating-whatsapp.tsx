import { MessageCircle } from "lucide-react";

export default function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/918482888104?text=Hi%20I%20want%20to%20book%20event%20decoration"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 rounded-full bg-green-500 p-4 text-white shadow-glow"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
