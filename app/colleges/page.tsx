import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBanner, EngagementSteps, FaqSection, PageHero, StrengthsGrid } from "@/components/sections";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { collegeFaq } from "@/content/faq";

export const metadata: Metadata = {
  title: "For Colleges: Placement & Industry Readiness Training",
  description:
    "AccelMinds is a complete training partner for engineering colleges: customised programs, in-house trainers, daily assessments and progress reports for management.",
  alternates: { canonical: "/colleges" },
};

const deliverables = [
  {
    who: "For students",
    items: [
      "Structured training from in-house trainers",
      "Daily practice and assessments on the platform",
      "Coding contests and leaderboards",
      "Doubt-clearing sessions and follow-up groups",
    ],
  },
  {
    who: "For the placement cell",
    items: [
      "Batch-wise and department-wise progress",
      "Assessment results the same day",
      "Company-specific preparation before drives",
      "One partner to coordinate with",
    ],
  },
  {
    who: "For management",
    items: [
      "Regular performance reports",
      "Student 360° and batch consolidated reports",
      "Excel exports for reviews and audits",
      "Visibility into training outcomes",
    ],
  },
];

export default function CollegesPage() {
  return (
    <>
      <PageHero
        eyebrow="For colleges & universities"
        title="Your complete college training partner"
        description="From program planning and content to daily assessments, performance reporting and student support, AccelMinds supports your college at every stage of preparing students for their careers."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" arrow>
            Book a demo
          </ButtonLink>
          <ButtonLink href="/programs" variant="glass">
            View programs
          </ButtonLink>
        </div>
      </PageHero>

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="What your college gets"
            title="Results everyone on campus can see"
            description="Training that students value, data your placement cell can act on, and reports management can trust."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {deliverables.map((d) => (
              <div key={d.who} className="bg-white p-7 border border-slate-200">
                <h3 className="text-xl font-bold text-ink">{d.who}</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {d.items.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="How we work" title="A partnership in four steps" />
          <EngagementSteps />
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Our methodology" title="Seven strengths behind every program" />
          <StrengthsGrid />
        </Container>
      </Section>

      <FaqSection title="Questions colleges ask us" items={collegeFaq} />

      <CtaBanner title="Let’s plan training for your next batch" />
    </>
  );
}
