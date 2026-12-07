import type { Metadata } from "next";
import { ChartColumn, ClipboardCheck, Layers, MonitorCog, Scaling, UserCheck, type LucideIcon } from "lucide-react";
import { CtaBanner, FaqSection, LogoWall, PageHero, Testimonials } from "@/components/sections";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { partnerFaq } from "@/content/faq";

export const metadata: Metadata = {
  title: "For Training Partners: Trainers & Tech for CRT Companies",
  description:
    "AccelMinds empowers Campus Recruitment Training (CRT) and EdTech companies with screened technical, aptitude and verbal trainers, standardised curriculum and a learning platform.",
  alternates: { canonical: "/training-partners" },
};

const challenges: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: UserCheck,
    title: "Shortage of skilled trainers",
    text: "Access screened professionals across technical, aptitude and verbal domains with proven delivery experience.",
  },
  {
    icon: Layers,
    title: "Inconsistent training quality",
    text: "Standardised curriculum frameworks keep delivery consistent across every batch and campus.",
  },
  {
    icon: ClipboardCheck,
    title: "Manual assessment & feedback",
    text: "Automated evaluation on our platform reduces operational effort and improves reporting accuracy.",
  },
  {
    icon: Scaling,
    title: "Limited scalability",
    text: "Expand across multiple campuses without sacrificing delivery quality or trainer oversight.",
  },
  {
    icon: ChartColumn,
    title: "Lack of performance insights",
    text: "Dashboards and reports show learner growth and trainer effectiveness for every engagement.",
  },
];

const models = [
  {
    name: "Trainers",
    text: "Screened technical, aptitude and verbal trainers for your CRT engagements, on your schedule.",
  },
  {
    name: "Platform",
    text: "Assessments, coding lab, question banks, leaderboards and reports for your batches, or a custom test portal.",
  },
  {
    name: "Trainers + Platform",
    text: "End-to-end delivery: trainers, curriculum, daily assessments and reporting under your brand partnership.",
  },
];

export default function TrainingPartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="For CRT & EdTech companies"
        title="Elite trainers and intelligent tech for campus recruitment training"
        description="AccelMinds empowers Campus Recruitment Training companies with top-tier trainers across technical, aptitude and verbal domains, plus technology that streamlines CRT workflows from assessments to analytics."
      >
        <ButtonLink href="/contact" arrow>
          Partner with us
        </ButtonLink>
      </PageHero>

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Problems we address"
            title="Turning operational bottlenecks into scalable systems"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {challenges.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col gap-4  bg-white p-7 border border-slate-200">
                <span className="flex size-12 items-center justify-center rounded-md bg-brand-600 text-white">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="text-xl font-bold text-ink">{title}</h3>
                <p className="text-slate-600">{text}</p>
              </div>
            ))}
            <div className="flex flex-col justify-between gap-4  bg-navy-900 p-7 text-white">
              <MonitorCog aria-hidden className="size-8 text-brand-300" />
              <p className="font-display text-lg font-bold">
                Quality over quantity. Innovation over repetition. Lasting impact over temporary fixes.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Engagement models" title="Work with us the way you need" />
          <div className="grid gap-6 md:grid-cols-3">
            {models.map((m, i) => (
              <div
                key={m.name}
                className={`flex flex-col gap-3  p-7 ring-1 ${
                  i === 2 ? "bg-brand-600 text-white ring-brand-600" : "bg-white ring-slate-200"
                }`}
              >
                <span className={`text-sm font-semibold uppercase tracking-wider ${i === 2 ? "text-brand-100" : "text-brand-700"}`}>
                  Option {i + 1}
                </span>
                <h3 className={`text-2xl font-bold ${i === 2 ? "text-white" : "text-ink"}`}>{m.name}</h3>
                <p className={i === 2 ? "text-brand-100" : "text-slate-600"}>{m.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Our partners" title="Empowering training companies across India" />
          <LogoWall />
        </Container>
      </Section>

      <Testimonials />

      <FaqSection title="Questions partners ask us" items={partnerFaq} />

      <CtaBanner
        title="Ready to scale your CRT programs?"
        description="Tell us about your upcoming campus engagements. We’ll match trainers and set up the platform for your batches."
      />
    </>
  );
}
