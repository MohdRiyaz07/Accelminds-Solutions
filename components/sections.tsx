import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  Quote,
} from "lucide-react";
import type { ReactNode } from "react";
import { programIcons, strengthIcons } from "@/components/icons";
import { ButtonLink, Container, Eyebrow, Section, SectionHeading } from "@/components/ui";
import type { Program } from "@/content/programs";
import { clients, testimonials } from "@/content/social-proof";
import { engagementSteps, strengths } from "@/content/strengths";
import { site, stats } from "@/content/site";

/* ======================================================================
   Backdrops
   ====================================================================== */

/** Aurora glow + dot grid for dark heroes. */
export function DarkBackdrop() {
  return (
    <>
      <div aria-hidden className="aurora pointer-events-none absolute inset-x-0 -top-32 h-[46rem]" />
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
    </>
  );
}

/* ======================================================================
   Inner-page hero
   ====================================================================== */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <DarkBackdrop />
      <Container className="relative flex flex-col items-start gap-6 pt-36 pb-20 sm:pt-44 sm:pb-24">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-[2.5rem] leading-[1.06] font-bold sm:text-6xl">{title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>
        {children && <div className="mt-2">{children}</div>}
      </Container>
    </section>
  );
}

/* ======================================================================
   Logos: marquee (home) and wall (inner pages)
   ====================================================================== */
function LogoChip({ name, logo }: { name: string; logo: string }) {
  return (
    <span className="flex h-16 w-40 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 sm:h-20 sm:w-48">
      <Image
        src={logo}
        alt={name}
        width={200}
        height={90}
        className="max-h-10 w-auto object-contain grayscale transition duration-300 group-hover:grayscale-0 sm:max-h-12"
      />
    </span>
  );
}

export function LogoMarquee({ title }: { title?: string }) {
  return (
    <div className="flex flex-col gap-6">
      {title && <p className="text-center text-sm font-medium text-slate-500">{title}</p>}
      <div className="marquee group overflow-hidden">
        <ul className="marquee-track flex w-max gap-4">
          {[...clients, ...clients].map((c, i) => (
            <li key={`${c.name}-${i}`} data-dup={i >= clients.length ? "" : undefined} aria-hidden={i >= clients.length}>
              <LogoChip name={c.name} logo={c.logo} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function LogoWall({ title }: { title?: string }) {
  return (
    <div className="flex flex-col gap-8">
      {title && <p className="text-sm font-medium text-slate-500">{title}</p>}
      <ul className="group grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {clients.map((c) => (
          <li key={c.name} className="[&_span]:w-full">
            {c.url ? (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="block">
                <LogoChip name={c.name} logo={c.logo} />
              </a>
            ) : (
              <LogoChip name={c.name} logo={c.logo} />
            )}
          </li>
        ))}
        <li className="flex h-16 items-center justify-center rounded-2xl border border-dashed border-slate-300 text-sm font-medium text-slate-500 sm:h-20">
          and growing
        </li>
      </ul>
    </div>
  );
}

/* ======================================================================
   Stats: big-number tiles
   ====================================================================== */
const statNotes = [
  "Students trained across colleges and partner batches",
  "Training engagements and projects delivered",
  "Trainers and mentors with industry experience",
  "Client satisfaction across our engagements",
];

export function StatsBand({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`flex flex-col gap-2 rounded-3xl border p-6 sm:p-7 ${
            light ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"
          }`}
        >
          <dt className={`order-2 font-semibold ${light ? "text-white" : "text-ink"}`}>{s.label}</dt>
          <dd
            className={`order-1 font-display text-4xl font-extrabold tracking-tight sm:text-5xl ${
              light ? "text-gradient" : "text-gradient-dark"
            }`}
          >
            {s.value}
          </dd>
          <dd className={`order-3 hidden text-sm leading-relaxed sm:block ${light ? "text-slate-400" : "text-slate-500"}`}>
            {statNotes[i]}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ======================================================================
   Testimonials: "wall of love" masonry
   ====================================================================== */
const logoFor = (company: string) => clients.find((c) => c.name === company);

export function Testimonials() {
  const [featured, ...rest] = testimonials;
  const featuredLogo = logoFor(featured.company);
  return (
    <Section className="bg-slate-50">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          align="center"
          eyebrow="Client stories"
          title="Partners who scaled with us"
          description="Training companies across India trust our trainers and technology with their campus programs."
        />
        <div className="columns-1 gap-4 md:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          <figure className="relative isolate overflow-hidden rounded-3xl bg-navy-950 p-8 text-white sm:p-10">
            <div aria-hidden className="aurora absolute -inset-20 -z-10 opacity-60" />
            <Quote aria-hidden className="size-8 text-brand-300" />
            <blockquote className="mt-6 font-display text-2xl leading-snug font-semibold">{featured.quote}</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              {featuredLogo && (
                <span className="flex size-12 items-center justify-center overflow-hidden rounded-xl bg-white p-1">
                  <Image src={featuredLogo.logo} alt="" width={96} height={96} className="max-h-10 w-auto object-contain" />
                </span>
              )}
              <span>
                <span className="block font-semibold">{featured.role}</span>
                <span className="block text-sm text-slate-400">{featured.company}</span>
              </span>
            </figcaption>
          </figure>

          {rest.map((t) => {
            const logo = logoFor(t.company);
            return (
              <figure key={t.company} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <blockquote className="text-[17px] leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  {logo ? (
                    <span className="flex size-11 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1">
                      <Image src={logo.logo} alt="" width={88} height={88} className="max-h-9 w-auto object-contain" />
                    </span>
                  ) : (
                    <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-sm font-bold text-brand-700">
                      {t.initials}
                    </span>
                  )}
                  <span className="text-sm">
                    <span className="block font-semibold text-ink">{t.role}</span>
                    <span className="block text-slate-500">{t.company}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}

          <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-violet-glow p-7 text-white">
            <p className="font-display text-5xl font-extrabold">{stats[3].value}</p>
            <p className="mt-2 font-semibold">{stats[3].label}</p>
            <p className="mt-1 text-sm text-white/75">Across our college and training-partner engagements.</p>
            <Link href="/training-partners" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
              Become a partner <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ======================================================================
   Programs
   ====================================================================== */
export function ProgramCard({ program }: { program: Program }) {
  const Icon = programIcons[program.icon];
  return (
    <Link
      href={`/programs/${program.slug}`}
      className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10 sm:p-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-5 -right-1 font-display text-[7rem] leading-none font-extrabold text-slate-100 transition group-hover:text-brand-50"
      >
        0{program.number}
      </span>
      <span className="relative flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/30">
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="relative flex flex-col gap-1.5">
        <h3 className="text-xl font-bold text-ink">{program.short}</h3>
        <p className="text-sm font-medium text-brand-700">{program.focus}</p>
      </div>
      <p className="relative leading-relaxed text-slate-600">{program.summary}</p>
      <div className="relative mt-auto flex items-center justify-between border-t border-slate-100 pt-5 text-sm">
        <span className="text-slate-500">
          Duration: <span className="font-semibold text-ink">{program.duration.split(":")[0]}</span>
        </span>
        <span className="flex size-9 items-center justify-center rounded-full bg-slate-100 text-ink transition group-hover:bg-brand-600 group-hover:text-white">
          <ArrowUpRight aria-hidden className="size-4" />
        </span>
      </div>
    </Link>
  );
}

export function ProgramPathway() {
  const core = [
    { href: "/programs/irtp", name: "IRTP", note: "Career readiness" },
    { href: "/programs/beyond-basics", name: "Beyond Basics", note: "Core DSA, SQL and aptitude" },
    { href: "/programs/super-pack", name: "Super Pack", note: "Product-company preparation" },
  ];
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="text-2xl font-bold text-ink">A pathway, not a one-off course</h3>
        <p className="text-sm text-slate-500">Start where your students are. Progress them to their goal.</p>
      </div>
      <ol className="relative mt-10 grid gap-6 md:grid-cols-3">
        <span
          aria-hidden
          className="absolute top-5 right-[16%] left-[16%] hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-500 to-violet-glow md:block"
        />
        {core.map((c, i) => (
          <li key={c.href} className="relative">
            <Link href={c.href} className="group flex flex-col items-start gap-3 md:items-center md:text-center">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white ring-8 ring-white">
                {i + 1}
              </span>
              <span className="font-display text-lg font-bold text-ink group-hover:text-brand-700">{c.name}</span>
              <span className="-mt-2 text-sm text-slate-500">{c.note}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 sm:flex-row sm:items-center">
        <span className="flex items-center gap-2 px-2 text-sm font-semibold text-slate-600">
          <Plus aria-hidden className="size-4" /> Add at any stage
        </span>
        <Link
          href="/programs/company-specific"
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-brand-600 hover:text-brand-700"
        >
          Company-Specific Training
        </Link>
        <Link
          href="/programs/development"
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-brand-600 hover:text-brand-700"
        >
          Development Training Program
        </Link>
      </div>
    </div>
  );
}

/* ======================================================================
   Strengths (inner pages): icon cards
   ====================================================================== */
export function StrengthsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {strengths.map((s) => {
        const Icon = strengthIcons[s.icon];
        return (
          <div key={s.title} className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <Icon aria-hidden className="size-5" strokeWidth={1.75} />
            </span>
            <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{s.description}</p>
          </div>
        );
      })}
      <div className="flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-br from-brand-600 to-violet-glow p-6 text-white">
        <p className="font-display text-xl leading-snug font-semibold">Built around your college, not a template.</p>
        <Link href="/colleges" className="inline-flex items-center gap-2 text-sm font-semibold">
          How we work <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </div>
  );
}

/* ======================================================================
   Why AccelMinds: bento
   ====================================================================== */
function BentoShot({ src, alt, position = "object-left-top" }: { src: string; alt: string; position?: string }) {
  return (
    <div className="relative mt-8 min-h-48 flex-1 overflow-hidden rounded-t-2xl border border-b-0 border-slate-200 bg-white shadow-[0_-12px_40px_-20px_rgb(28_24_245/0.35)] transition duration-500 group-hover:-translate-y-1">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover ${position}`} />
    </div>
  );
}

function BentoHead({ k, light = false }: { k: keyof typeof strengthIcons; light?: boolean }) {
  const Icon = strengthIcons[k];
  const s = strengths.find((x) => x.icon === k)!;
  return (
    <div className="flex flex-col gap-3">
      <span
        className={`flex size-11 items-center justify-center rounded-2xl ${light ? "bg-white/10 text-white" : "bg-white text-brand-600 shadow-sm ring-1 ring-slate-200"}`}
      >
        <Icon aria-hidden className="size-5" strokeWidth={1.75} />
      </span>
      <h3 className={`text-xl font-bold ${light ? "text-white" : "text-ink"}`}>{s.title}</h3>
      <p className={`max-w-md text-sm leading-relaxed ${light ? "text-white/75" : "text-slate-600"}`}>{s.description}</p>
    </div>
  );
}

export function WhyBento() {
  const tile = "group relative isolate flex flex-col overflow-hidden rounded-3xl p-7 sm:p-8";
  return (
    <div className="grid auto-rows-[minmax(16rem,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div className={`${tile} bg-gradient-to-b from-brand-50 via-brand-50/50 to-white pb-0 ring-1 ring-brand-100 sm:pb-0 md:row-span-2 lg:col-span-2`}>
        <BentoHead k="platform" />
        <BentoShot src="/platform/dashboard.jpg" alt="AccelMinds Learning Platform dashboard" />
      </div>
      <div className={`${tile} bg-slate-50 pb-0 ring-1 ring-slate-200 sm:pb-0 lg:col-span-2`}>
        <BentoHead k="assessment" />
        <BentoShot src="/platform/question-bank.jpg" alt="Question bank with organised topics" />
      </div>
      <div className={`${tile} justify-end bg-navy-950`}>
        <div aria-hidden className="aurora absolute -inset-10 -z-10 opacity-50" />
        <BentoHead k="trainer" light />
      </div>
      <div className={`${tile} justify-end bg-gradient-to-br from-brand-600 to-violet-glow`}>
        <BentoHead k="report" light />
      </div>
      <div className={`${tile} bg-slate-50 pb-0 ring-1 ring-slate-200 sm:pb-0 md:col-span-2`}>
        <BentoHead k="contest" />
        <BentoShot src="/platform/leaderboard.jpg" alt="College leaderboard" position="object-top" />
      </div>
      <div className={`${tile} bg-white ring-1 ring-slate-200`}>
        <BentoHead k="support" />
      </div>
      <div className={`${tile} bg-white ring-1 ring-slate-200`}>
        <BentoHead k="content" />
      </div>
    </div>
  );
}

/* ======================================================================
   How we work: numbered cards on a gradient rail
   ====================================================================== */
export function EngagementSteps({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <span
        aria-hidden
        className="absolute top-[3.1rem] right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-brand-500 via-violet-glow to-cyan-glow lg:block"
      />
      {engagementSteps.map((s, i) => (
        <li
          key={s.title}
          className={`relative flex flex-col gap-3 rounded-3xl border p-6 sm:p-7 ${
            light ? "border-white/10 bg-navy-900/80 backdrop-blur" : "border-slate-200 bg-white"
          }`}
        >
          <span
            className={`flex size-11 items-center justify-center rounded-2xl font-display text-sm font-bold ${
              light ? "bg-white text-navy-900" : "bg-brand-600 text-white"
            }`}
          >
            0{i + 1}
          </span>
          <h3 className={`mt-3 text-lg font-semibold ${light ? "text-white" : "text-ink"}`}>{s.title}</h3>
          <p className={`text-sm leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}>{s.description}</p>
        </li>
      ))}
    </ol>
  );
}

/* ======================================================================
   FAQ
   ====================================================================== */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-2xl border border-slate-200 bg-white px-6 transition open:border-brand-200 open:shadow-lg open:shadow-brand-600/5"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-ink transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <Section>
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.7fr]">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="text-[2rem] leading-[1.1] font-bold text-ink sm:text-5xl">{title}</h2>
          <div className="mt-4 flex flex-col gap-4 rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200">
            <p className="font-semibold text-ink">Still have a question?</p>
            <p className="-mt-2 text-sm text-slate-600">Talk to our team. We usually reply within one working day.</p>
            <div className="flex flex-col gap-2.5 text-sm font-medium">
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ink hover:text-brand-700"
              >
                <MessageCircle aria-hidden className="size-4 text-[#1faa53]" /> Chat on WhatsApp
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all text-ink hover:text-brand-700">
                <Mail aria-hidden className="size-4 shrink-0 text-brand-600" /> {site.email}
              </a>
              <a href={site.phoneHref} className="flex items-center gap-3 text-ink hover:text-brand-700">
                <Phone aria-hidden className="size-4 text-brand-600" /> {site.phone}
              </a>
            </div>
          </div>
        </div>
        <Faq items={items} />
      </Container>
    </Section>
  );
}

/* ======================================================================
   Closing CTA: aurora card
   ====================================================================== */
export function CtaBanner({
  title = "Ready to accelerate your students’ careers?",
  description = "Tell us about your college or training company. We’ll recommend the right program and share a plan.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="px-3 py-16 sm:px-5 sm:py-20">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-16 text-center sm:px-14 sm:py-24">
        <div aria-hidden className="aurora absolute inset-0 -z-10 scale-125" />
        <div aria-hidden className="dot-grid absolute inset-0 -z-10" />
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <h2 className="text-[2rem] leading-[1.1] font-bold text-white sm:text-5xl">{title}</h2>
          <p className="text-lg text-slate-300">{description}</p>
          <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/contact" variant="light" size="lg" arrow>
              Book a demo
            </ButtonLink>
            <ButtonLink href={site.whatsappHref} variant="glass" size="lg" target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden className="size-4" /> Chat on WhatsApp
            </ButtonLink>
          </div>
          <p className="text-sm text-slate-400">Customised plan for your batch · Reply within one working day</p>
        </div>
      </div>
    </section>
  );
}
