import type { Metadata } from "next";
import {
  Building2,
  ChartColumn,
  ClipboardCheck,
  CodeXml,
  FileSpreadsheet,
  Lock,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CtaBanner, PageHero } from "@/components/sections";
import { Screenshot } from "@/components/screenshot";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "AccelMinds Learning Platform",
  description:
    "The AccelMinds Learning Platform brings assessments, question banks, a coding lab, leaderboards, hackathons and Excel reports together for colleges and training partners.",
  alternates: { canonical: "/platform" },
};

type Feature = { icon: LucideIcon; title: string; text: string; points: string[]; image: string };

const features: Feature[] = [
  {
    icon: Building2,
    title: "College command center",
    text: "One dashboard for student participation, assessment completion, grading workload and results.",
    points: ["Live counts of students, assessments and deliveries", "Pass / fail / pending result mix", "Weekly submission activity"],
    image: "/platform/dashboard.jpg",
  },
  {
    icon: Users,
    title: "Students, departments and batches",
    text: "Organise your college the way it actually runs, and onboard hundreds of students in minutes.",
    points: ["Bulk student import from a template", "Departments, batches and cross-department groups", "Trainer accounts with clear permissions"],
    image: "/platform/batches.jpg",
  },
  {
    icon: ClipboardCheck,
    title: "Assessments and question bank",
    text: "Build reusable assessments from organised question banks and assign them to batches.",
    points: ["Aptitude, technical, coding and custom banks", "Nested topics and Markdown import", "Duration, pass marks and attempt limits"],
    image: "/platform/question-bank.jpg",
  },
  {
    icon: CodeXml,
    title: "Coding lab and problem library",
    text: "Students write, run and test code in the browser and practise on curated problems.",
    points: ["Multi-language code editor with custom input", "Problems tagged by topic, difficulty and company", "Acceptance rates and marks per problem"],
    image: "/platform/problems.jpg",
  },
  {
    icon: Trophy,
    title: "Leaderboards, contests and hackathons",
    text: "Healthy competition that keeps students practising between sessions.",
    points: ["College-wide and batch leaderboards", "External coding-profile rankings", "Hackathon studio for campus events"],
    image: "/platform/leaderboard.jpg",
  },
  {
    icon: FileSpreadsheet,
    title: "Report Studio",
    text: "Build the exact report management needs and export it to Excel.",
    points: ["Assignment deliveries and Student 360°", "Problem performance and course progress", "Class and batch consolidated reports"],
    image: "/platform/report-studio.jpg",
  },
  {
    icon: ChartColumn,
    title: "Student activity insights",
    text: "See engagement trends across the year without intrusive tracking.",
    points: ["Active learning time heatmap", "Programming language usage", "Assignment engagement and completion"],
    image: "/platform/student-activity.jpg",
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow={site.platformName}
        title="Learning, practice and assessments, in one platform"
        description="Built in-house by AccelMinds, the platform powers daily assessments and progress reporting for every program, and is available to training partners for their own batches."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" arrow>
            Request a platform demo
          </ButtonLink>
          <ButtonLink href={site.platformUrl} variant="glass" target="_blank" rel="noopener noreferrer">
            Log in
          </ButtonLink>
        </div>
      </PageHero>

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Features"
            title="Everything your placement cell needs"
            description="Designed with colleges and trainers, so the platform matches how campus training is actually delivered."
          />
          <div className="flex flex-col gap-20">
            {features.map(({ icon: Icon, title, text, points, image }, i) => (
              <article key={title} className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
                <div className={`flex flex-col gap-4 ${i % 2 ? "lg:order-2" : ""}`}>
                  <span className="flex size-12 items-center justify-center rounded-md bg-brand-50 text-brand-600">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h3 className="text-2xl font-bold text-ink">{title}</h3>
                  <p className="text-lg text-slate-600">{text}</p>
                  <ul className="flex flex-col gap-2 text-slate-700">
                    {points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-600" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <Screenshot src={image} alt={`${title} screen on the AccelMinds Learning Platform`} className={i % 2 ? "lg:order-1" : ""} />
              </article>
            ))}
          </div>
          <div>
            <article className="flex flex-col gap-6  bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white md:flex-row md:items-center">
              <Sparkles aria-hidden className="size-10 shrink-0 text-brand-200" />
              <div className="flex-1">
                <h3 className="text-xl font-bold">Custom test portals</h3>
                <p className="mt-2 text-brand-100">
                  Training partners can get assessments and portals tailored to their own CRT workflows.
                </p>
              </div>
              <ButtonLink href="/training-partners" variant="light" arrow className="w-fit">
                For training partners
              </ButtonLink>
            </article>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container className="grid items-center gap-10 lg:grid-cols-[auto_1fr]">
          <span className="flex size-16 items-center justify-center  bg-white text-brand-600 border border-slate-200">
            <Lock aria-hidden className="size-8" />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-ink">Privacy by design</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-slate-600">
              Role-based access keeps each college’s data separate. Activity insights count only focused,
              recent use of the platform and show college-wide totals. They never expose individual browsing or
              code-entry history.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBanner title="See the platform with your own batch" description="We’ll walk your team through assessments, the coding lab and reports in a live demo." />
    </>
  );
}
