import type { Metadata } from "next";
import {
  Calculator,
  Check,
  CodeXml,
  Eye,
  FolderGit2,
  LayoutDashboard,
  MessagesSquare,
  Target,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { team, type TeamIcon } from "@/content/team";

import { CtaBanner, LogoWall, PageHero, StatsBand } from "@/components/sections";
import { Container, Section, SectionHeading } from "@/components/ui";

const teamIcons: Record<TeamIcon, LucideIcon> = {
  code: CodeXml,
  aptitude: Calculator,
  communication: MessagesSquare,
  projects: FolderGit2,
  platform: LayoutDashboard,
  success: UsersRound,
};

export const metadata: Metadata = {
  title: "About AccelMinds Solutions",
  description:
    "AccelMinds Solutions Pvt. Ltd. is a Hyderabad-based training and technology company helping colleges and training partners make students industry-ready.",
  alternates: { canonical: "/about" },
};

const mission = [
  "Deliver high-impact training through expert educators",
  "Develop scalable technology to optimise training workflows",
  "Continuously innovate for evolving educational needs",
  "Empower students with real-world, job-ready skills",
];

const values = [
  { title: "Quality over quantity", text: "Fewer, better trainers and content that's reviewed against recruitment patterns." },
  { title: "Innovation over repetition", text: "We build our own platform and tools instead of repeating yesterday's methods." },
  { title: "Lasting impact over temporary fixes", text: "We measure success by student outcomes, not hours delivered." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Accelerate the future of learning"
        description="AccelMinds Solutions Pvt. Ltd. partners with engineering colleges and training companies to deliver structured technical training, placement preparation, industry-readiness programs and practical development training."
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-slate-700">
            <h2 className="text-3xl font-bold text-ink">Who we are</h2>
            <p>
              We started by empowering Campus Recruitment Training companies with top-tier trainers across technical,
              aptitude and verbal domains. Along the way, we built intelligent tools that streamline training
              workflows, from automated assessments to real-time analytics.
            </p>
            <p>
              Today we work directly with colleges as a complete training partner. We handle program planning and
              content, daily assessments, performance reporting and student support, all backed by our in-house
              trainers and the AccelMinds Learning Platform.
            </p>
          </div>
          <div className="grid gap-6">
            <div className="bg-brand-600 p-8 text-white">
              <Eye aria-hidden className="size-8 text-brand-200" />
              <h3 className="mt-4 text-2xl font-bold">Our vision</h3>
              <p className="mt-2 text-brand-100">
                To become the most trusted partner for colleges, CRT and EdTech companies by delivering cutting-edge
                training and technology that shape future-ready talent.
              </p>
            </div>
            <div className="bg-white p-8 border border-slate-200">
              <Target aria-hidden className="size-8 text-brand-600" />
              <h3 className="mt-4 text-2xl font-bold text-ink">Our mission</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {mission.map((m) => (
                  <li key={m} className="flex items-start gap-3 text-slate-700">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="What we believe" title="Our values" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="bg-white p-7 border border-slate-200">
                <span className="font-display text-sm font-semibold text-brand-600">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
          <StatsBand />
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Our team"
            title="Powered by industry experts"
            description="Experienced trainers, technology specialists, project mentors and industry professionals dedicated to measurable growth for every learner."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => {
              const Icon = teamIcons[m.icon];
              return (
                <article key={m.name} className="flex flex-col gap-4  bg-white p-7 border border-slate-200">
                  <span className="flex size-12 items-center justify-center rounded-md bg-brand-600 text-white">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-ink">{m.name}</h3>
                    <p className="mt-1 text-sm font-medium text-brand-700">{m.title}</p>
                  </div>
                  <p className="leading-relaxed text-slate-600">{m.bio}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <Container className="pb-24">
        <LogoWall title="Organisations we work with" />
      </Container>

      <CtaBanner />
    </>
  );
}
