import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/utils";

export function WhatsappFab() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "911234567890";
  const href = whatsappLink(number, "Hello Rahim Marble Company, I'd like to know more about your marble products.");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-500"
    >
      <MessageCircle size={26} fill="white" strokeWidth={0} />
    </a>
  );
}
