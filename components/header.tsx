"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, LogIn, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { ButtonLink } from "@/components/ui";

/** Floating glass "pill" navigation that tightens on scroll. */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-3 transition-all duration-300 sm:px-5 ${scrolled ? "pt-2" : "pt-4"}`}>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/60 bg-white/95 pr-2 pl-4 shadow-[0_8px_30px_-12px_rgb(7_11_36/0.35)] backdrop-blur-xl transition-all duration-300 sm:pl-5 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
          <Image
            src="/brand/accelminds-logo-transparent.png"
            alt={site.name}
            width={978}
            height={242}
            priority
            className={`w-auto transition-all duration-300 ${scrolled ? "h-9" : "h-10 sm:h-11"}`}
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                isActive(item.href) ? "bg-slate-900/5 text-ink" : "text-slate-600 hover:bg-slate-900/5 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <a
            href={site.platformUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-900/5 hover:text-ink"
          >
            <LogIn aria-hidden className="size-4" /> Log in
          </a>
          <ButtonLink href="/contact" arrow className="py-2.5">
            Book a demo
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-full text-ink hover:bg-slate-900/5 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="animate-fade-in mx-auto mt-2 max-w-7xl rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-navy-900/20 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium ${
                  isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-slate-700"
                }`}
              >
                {item.label}
                <ArrowRight aria-hidden className="size-4 text-slate-300" />
              </Link>
            ))}
          </nav>
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
            <a
              href={site.platformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-slate-200 py-3 text-sm font-semibold text-ink"
            >
              <LogIn aria-hidden className="size-4" /> Log in
            </a>
            <ButtonLink href="/contact" onClick={() => setOpen(false)}>
              Book a demo
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
