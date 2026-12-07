import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { CtaBanner, PageHero, ProgramCard, ProgramPathway } from "@/components/sections";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { programs } from "@/content/programs";

export const metadata: Metadata = {
  title: "Training Programs for Engineering Colleges",
  description:
    "Five AccelMinds programs: IRTP, Beyond Basics, Super Pack, Company-Specific Training and the Development Training Program. Compare focus, duration and what's included.",
  alternates: { canonical: "/programs" },
};

const flexibility = [
  "Programs can be customised according to college requirements.",
  "Duration and delivery schedules are finalised with the college.",
  "Aptitude and soft-skills modules are included in Beyond Basics and Super Pack.",
  "Relevant aptitude and soft-skills modules can be added to any other program.",
  "Training is conducted according to student skill levels and placement objectives.",
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Five programs. One goal: placement-ready students."
        description="Choose a single program or combine them into a pathway, from industry readiness and core DSA to product-company preparation and full-stack projects."
      />

      <Section>
        <Container className="flex flex-col gap-12">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <ProgramCard key={p.slug} program={p} />
            ))}
            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-navy-900 p-8 text-white">
              <div>
                <h3 className="text-xl font-bold">Not sure where to start?</h3>
                <p className="mt-3 leading-relaxed text-slate-300">
                  Share your students’ year and placement goals and we’ll recommend the right program.
                </p>
              </div>
              <ButtonLink href="/contact" variant="light" arrow className="w-fit">
                Get a recommendation
              </ButtonLink>
            </div>
          </div>
          <ProgramPathway />
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow="Compare" title="Programs at a glance" />
          <div className="overflow-x-auto  bg-white border border-slate-200">
            <table className="w-full min-w-[760px] text-left text-sm">
              <caption className="sr-only">Comparison of AccelMinds training programs</caption>
              <thead className="bg-navy-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Program</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Focus</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Ideal for</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Duration</th>
                  <th scope="col" className="px-5 py-4 text-center font-semibold">Aptitude &amp; soft skills</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {programs.map((p) => (
                  <tr key={p.slug} className="align-top even:bg-slate-50/60">
                    <th scope="row" className="px-5 py-4">
                      <Link href={`/programs/${p.slug}`} className="font-semibold text-brand-700 hover:underline">
                        {p.short}
                      </Link>
                    </th>
                    <td className="px-5 py-4 text-slate-700">{p.focus}</td>
                    <td className="px-5 py-4 text-slate-600">{p.idealFor}</td>
                    <td className="px-5 py-4 text-slate-700">{p.duration}</td>
                    <td className="px-5 py-4 text-center">
                      {p.includesAptitude === "Included" ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <Check aria-hidden className="size-4" /> Included
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Minus aria-hidden className="size-4" /> On request
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="Flexible training approach"
            title="Shaped around your students and objectives"
            description="AccelMinds works with each college to shape the training around its students and placement goals."
          />
          <ul className="flex flex-col divide-y divide-slate-200 border-y border-slate-200">
            {flexibility.map((f) => (
              <li key={f} className="flex items-start gap-3 py-5">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                <span className="text-slate-700">{f}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBanner title="Not sure which program fits your batch?" description="Share your students’ year, departments and placement goals. We’ll recommend a program and schedule." />
    </>
  );
}
