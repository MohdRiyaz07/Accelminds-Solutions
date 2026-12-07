import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { programs } from "@/content/programs";
import { site } from "@/content/site";
import { Container } from "@/components/ui";

const company = [
  { label: "About", href: "/about" },
  { label: "Platform", href: "/platform" },
  { label: "For Colleges", href: "/colleges" },
  { label: "For Training Partners", href: "/training-partners" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-slate-300">
      <div aria-hidden className="aurora absolute inset-x-0 -bottom-40 -z-10 h-96 opacity-40" />
      <Container className="grid gap-12 pt-20 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-5">
          <Link href="/" className="w-fit">
            <Image
              src="/brand/accelminds-logo-light.png"
              alt={site.name}
              width={978}
              height={242}
              className="h-12 w-auto"
            />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Placement training, expert trainers and a learning platform for engineering colleges and the
            training companies that serve them.
          </p>
          <p className="font-display text-sm font-semibold text-white">{site.slogan}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Programs</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {programs.map((p) => (
              <li key={p.slug}>
                <Link href={`/programs/${p.slug}`} className="hover:text-white">
                  {p.short === p.name ? p.name : `${p.short}`}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Company</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {company.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="hover:text-white">
                  {c.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.platformUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Platform log in
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Get in touch</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="flex items-start gap-3 hover:text-white">
                <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-300" />
                <span className="break-all">{site.email}</span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone aria-hidden className="size-4 shrink-0 text-brand-300" />
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin aria-hidden className="size-4 shrink-0 text-brand-300" />
              {site.location}
            </li>
          </ul>
        </div>
      </Container>
      <Container>
        <p
          aria-hidden
          className="pointer-events-none bg-gradient-to-b from-white/15 to-white/0 bg-clip-text text-center font-display text-[18vw] leading-[0.85] font-extrabold tracking-tighter text-transparent select-none lg:text-[12.5rem]"
        >
          AccelMinds
        </p>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>
            © 2026 {site.legalName} All rights reserved.
          </p>
          <p>{site.tagline}</p>
        </Container>
      </div>
    </footer>
  );
}
