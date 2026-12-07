import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChartColumn,
  Check,
  ClipboardCheck,
  Handshake,
  Trophy,
  UserCheck,
  X,
} from "lucide-react";
import { PlatformStory } from "@/components/platform-story";
import { ProgramFinder } from "@/components/program-finder";
import {
  CtaBanner,
  DarkBackdrop,
  EngagementSteps,
  FaqSection,
  LogoMarquee,
  ProgramPathway,
  StatsBand,
  Testimonials,
  WhyBento,
} from "@/components/sections";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { collegeFaq } from "@/content/faq";

const heroChips = [
  { icon: ClipboardCheck, text: "Daily assessments", className: "-left-6 top-[30%]" },
  { icon: Trophy, text: "Leaderboards & contests", className: "-right-6 top-[14%]" },
  { icon: ChartColumn, text: "Reports for management", className: "-right-4 bottom-[18%]" },
];

const comparison = [
  { without: "Trainers change from batch to batch", with: "Dedicated in-house AccelMinds trainers" },
  { without: "Generic content for every college", with: "Programs customised to your students and target companies" },
  { without: "Tests on paper or spreadsheets", with: "Daily assessments on our own learning platform" },
  { without: "Results reach management weeks later", with: "Same-day results and Excel reports" },
  { without: "No follow-up after the session ends", with: "Doubt-clearing sessions and student groups" },
];

const audiences = [
  {
    icon: Building2,
    tag: "For colleges & universities",
    title: "Placement training your management can measure",
    points: ["Five structured programs", "In-house trainers", "Daily assessments and reports"],
    href: "/colleges",
    cta: "Training for colleges",
    image: "/platform/dashboard.jpg",
    dark: true,
  },
  {
    icon: Handshake,
    tag: "For training partners",
    title: "Trainers and technology for CRT companies",
    points: ["Screened technical and aptitude trainers", "Standardised curriculum", "Platform or custom test portal"],
    href: "/training-partners",
    cta: "Partner with us",
    image: "/platform/batches.jpg",
    dark: false,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ───────── Hero: dark, centered, outcome-led, product in view ───────── */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <DarkBackdrop />
        <Container className="relative flex flex-col items-center pt-36 text-center sm:pt-44">
          <Link
            href="/about"
            className="group inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pr-3 pl-1 text-xs text-slate-200 backdrop-blur transition hover:bg-white/10 sm:text-sm"
          >
            <span className="shrink-0 rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-semibold text-white">AccelMinds</span>
            <span className="truncate">Training partner for colleges &amp; CRT companies</span>
            <ArrowRight aria-hidden className="size-3.5 shrink-0 transition group-hover:translate-x-0.5" />
          </Link>

          <h1 className="mt-8 max-w-5xl text-[2.6rem] leading-[1.04] font-extrabold tracking-tight sm:text-7xl">
            Make every student <span className="text-gradient">placement-ready</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            In-house trainers, five structured programs and our own learning platform, with progress your placement
            cell can see every day.
          </p>

          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/contact" size="lg" arrow>
              Book a demo
            </ButtonLink>
            <ButtonLink href="/programs" variant="glass" size="lg">
              Explore programs
            </ButtonLink>
          </div>
          <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            {["In-house trainers", "Daily assessments", "Reports for management"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check aria-hidden className="size-4 text-cyan-glow" /> {t}
              </li>
            ))}
          </ul>

          {/* Product shot */}
          <div className="relative mt-16 w-full max-w-6xl sm:mt-20">
            <div aria-hidden className="absolute inset-x-10 -top-10 bottom-0 rounded-full bg-brand-600/40 blur-[90px]" />
            <div className="hero-shot relative rounded-2xl border border-white/15 bg-white/5 p-1.5 shadow-2xl shadow-black/50 backdrop-blur sm:rounded-3xl sm:p-2.5">
              <div className="overflow-hidden rounded-xl bg-white sm:rounded-2xl">
                <Image
                  src="/platform/dashboard.jpg"
                  alt="College dashboard on the AccelMinds Learning Platform showing students, assessments, submission activity and result mix"
                  width={1600}
                  height={770}
                  priority
                  sizes="(min-width: 1280px) 1150px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              {heroChips.map(({ icon: Icon, text, className }) => (
                <div
                  key={text}
                  aria-hidden
                  className={`absolute hidden items-center gap-2.5 rounded-2xl border border-white/60 bg-white/90 py-2.5 pr-4 pl-2.5 text-sm font-semibold text-ink shadow-xl shadow-navy-950/30 backdrop-blur-md lg:flex ${className}`}
                >
                  <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-glow text-white">
                    <Icon className="size-4" />
                  </span>
                  {text}
                </div>
              ))}
            </div>
          </div>
        </Container>
        {/* fade into the next section */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ───────── Social proof: logo marquee ───────── */}
      <section className="pt-6 pb-16 sm:pb-20">
        <LogoMarquee title="Trusted by training companies and institutions across India" />
      </section>

      {/* ───────── Impact numbers ───────── */}
      <Container className="reveal">
        <StatsBand />
      </Container>

      {/* ───────── Problem → solution comparison ───────── */}
      <Section>
        <Container className="flex flex-col gap-14">
          <SectionHeading
            align="center"
            eyebrow="Why colleges switch"
            title={
              <>
                Placement training, <span className="text-gradient-dark">without the guesswork</span>
              </>
            }
            description="Most campus training stops when the session ends. Ours is measured every day."
          />
          <div className="reveal grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
              <p className="text-sm font-semibold text-slate-500">Typical training vendor</p>
              <ul className="mt-6 flex flex-col gap-4">
                {comparison.map((c) => (
                  <li key={c.without} className="flex items-start gap-3 text-slate-500">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                      <X aria-hidden className="size-3.5" />
                    </span>
                    {c.without}
                  </li>
                ))}
              </ul>
            </div>
            <div className="gradient-border rounded-3xl p-7 shadow-xl shadow-brand-600/10 sm:p-9">
              <p className="text-sm font-semibold text-brand-700">With AccelMinds</p>
              <ul className="mt-6 flex flex-col gap-4">
                {comparison.map((c) => (
                  <li key={c.with} className="flex items-start gap-3 font-medium text-ink">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                      <Check aria-hidden className="size-3.5" />
                    </span>
                    {c.with}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* ───────── Choose your path ───────── */}
      <Section className="pt-0 sm:pt-0">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Who we work with" title="Choose your path" />
          <div className="reveal grid gap-4 lg:grid-cols-2">
            {audiences.map(({ icon: Icon, tag, title, points, href, cta, image, dark }) => (
              <Link
                key={href}
                href={href}
                className={`group relative isolate flex min-h-[32rem] flex-col overflow-hidden rounded-[2rem] p-8 transition duration-300 hover:-translate-y-1 sm:p-10 ${
                  dark ? "bg-navy-950 text-white" : "bg-brand-50 text-ink ring-1 ring-brand-100"
                }`}
              >
                {dark && <div aria-hidden className="aurora absolute -inset-20 -z-10 opacity-50" />}
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                      dark ? "bg-white/10 text-brand-200" : "bg-white text-brand-700"
                    }`}
                  >
                    <Icon aria-hidden className="size-3.5" /> {tag}
                  </span>
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-full transition group-hover:rotate-45 ${
                      dark ? "bg-white text-navy-900" : "bg-brand-600 text-white"
                    }`}
                  >
                    <ArrowUpRight aria-hidden className="size-5" />
                  </span>
                </div>
                <h3 className="mt-8 max-w-md text-3xl leading-tight font-bold sm:text-4xl">{title}</h3>
                <ul className={`mt-5 flex flex-wrap gap-2 text-sm ${dark ? "text-slate-300" : "text-slate-600"}`}>
                  {points.map((p) => (
                    <li
                      key={p}
                      className={`rounded-full border px-3 py-1 ${dark ? "border-white/15" : "border-brand-200 bg-white/60"}`}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <span className={`mt-6 text-sm font-semibold ${dark ? "text-white" : "text-brand-700"}`}>{cta} →</span>
                <div className="relative mt-8 -mr-8 -mb-8 min-h-44 flex-1 overflow-hidden rounded-tl-2xl shadow-2xl ring-1 ring-black/10 transition duration-500 group-hover:-translate-y-2 sm:-mr-10 sm:-mb-10">
                  <Image src={image} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-left-top" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────── Programs: personalised finder ───────── */}
      <Section className="bg-slate-50">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Find the right program"
            title="Tell us the goal. We’ll match the program."
            description="Five programs, each customisable to your students’ skill levels, departments and placement goals."
            action={
              <ButtonLink href="/programs" variant="secondary" arrow>
                Compare all programs
              </ButtonLink>
            }
          />
          <div className="reveal">
            <ProgramFinder />
          </div>
          <div className="reveal">
            <ProgramPathway />
          </div>
        </Container>
      </Section>

      {/* ───────── Platform: scroll-telling, dark ───────── */}
      <section className="relative isolate bg-navy-950 py-20 sm:py-28">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="aurora absolute inset-x-0 top-0 h-[40rem] opacity-60" />
        </div>
        <Container className="flex flex-col gap-14">
          <SectionHeading
            tone="light"
            eyebrow="AccelMinds Learning Platform"
            title="One platform for learning, practice and proof of progress"
            description="Real screens from a live college deployment. Scroll to explore."
            action={
              <ButtonLink href="/platform" variant="glass" arrow>
                All platform features
              </ButtonLink>
            }
          />
          <PlatformStory />
        </Container>
      </section>

      {/* ───────── Why AccelMinds: bento ───────── */}
      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading
            align="center"
            eyebrow="Why AccelMinds"
            title="A complete training partner, not just a vendor"
            description="Trainers, content, technology and reporting from one team that stays with your college at every stage."
          />
          <div className="reveal">
            <WhyBento />
          </div>
        </Container>
      </Section>

      {/* ───────── How we work ───────── */}
      <Section className="pt-0 sm:pt-0">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="How we work"
            title="From first call to placement-ready in four steps"
            action={
              <ButtonLink href="/contact" arrow>
                Start with step one
              </ButtonLink>
            }
          />
          <div className="reveal">
            <EngagementSteps />
          </div>
          <div className="reveal flex flex-col items-start gap-4 rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white">
                <UserCheck aria-hidden className="size-5" />
              </span>
              <p className="font-semibold text-ink">
                Training is delivered by AccelMinds’ own trainers, not outsourced freelancers.
              </p>
            </div>
            <Link href="/about" className="shrink-0 text-sm font-semibold text-brand-700 hover:underline">
              Meet the team →
            </Link>
          </div>
        </Container>
      </Section>

      <Testimonials />

      <FaqSection title="Questions colleges ask us" items={collegeFaq} />

      <CtaBanner />
    </>
  );
}
