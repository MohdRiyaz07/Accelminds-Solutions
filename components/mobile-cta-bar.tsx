import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";

/** Sticky bottom action bar on phones; the floating WhatsApp button covers larger screens. */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 p-3 backdrop-blur sm:hidden">
      <Link
        href="/contact"
        className="flex flex-1 items-center justify-center rounded-full bg-brand-600 py-3 text-sm font-semibold text-white"
      >
        Book a demo
      </Link>
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-ink"
      >
        <MessageCircle aria-hidden className="size-4 text-[#1faa53]" /> WhatsApp
      </a>
    </div>
  );
}
