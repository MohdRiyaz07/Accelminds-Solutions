import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AccelMinds on WhatsApp"
      className="fixed right-5 bottom-5 z-40 hidden sm:flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle aria-hidden className="size-7" />
    </a>
  );
}
