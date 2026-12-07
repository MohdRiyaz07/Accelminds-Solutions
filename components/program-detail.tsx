import Link from "next/link";
import { ArrowRight, Check, Clock, GraduationCap, Info, Layers } from "lucide-react";
import { programIcons } from "@/components/icons";
import { CtaBanner, PageHero, ProgramCard } from "@/components/sections";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { programs, type Program } from "@/content/programs";

export function ProgramDetail({ program }: { program: Program }) {
  const Icon = programIcons[program.icon];
  const related = programs.filter((p) => p.slug !== program.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Program ${program.number}${program.short !== program.name ? ` · ${program.short}` : ""}`}
        title={program.name}
        description={program.description}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" arrow>
            Book a demo
          </ButtonLink>
          <ButtonLink href="/programs" variant="glass">
            Compare programs
          </ButtonLink>
        </div>
      </PageHero>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="text-2xl font-bold text-ink">Key areas</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {program.keyAreas.map((k) => (
                  <li key={k} className="flex items-start gap-3 rounded-md bg-slate-50 p-4 border border-slate-200">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    <span className="text-slate-700">{k}</span>
                  </li>
                ))}
              </ul>
              {program.note && (
                <p className="mt-6 flex gap-3 rounded-md border-l-4 border-brand-600 bg-brand-50 p-4 text-sm text-slate-700">
                  <Info aria-hidden className="size-5 shrink-0 text-brand-600" />
                  <span>
                    <strong>Note:</strong> {program.note}
                  </span>
                </p>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-ink">What your students gain</h2>
              <ul className="mt-6 flex flex-col gap-4">
                {program.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                      <Check aria-hidden className="size-3.5" />
                    </span>
                    <span className="text-lg text-slate-700">{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 p-8 border border-slate-200">
              <h2 className="text-2xl font-bold text-ink">How progress is tracked</h2>
              <p className="mt-3 leading-relaxed text-slate-600">
                Students practise and take regular assessments on the AccelMinds Learning Platform. Your college
                receives assessment reports and student performance tracking, with batch-wise, department-wise and
                student-level views exportable to Excel.
              </p>
              <Link href="/platform" className="mt-4 inline-flex items-center gap-1 font-semibold text-brand-700">
                See the platform <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-6  bg-white p-7 border border-slate-200">
              <span className="flex size-14 items-center justify-center  bg-brand-600 text-white">
                <Icon aria-hidden className="size-7" />
              </span>
              <dl className="flex flex-col gap-5">
                <div className="flex gap-3">
                  <GraduationCap aria-hidden className="size-5 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Ideal for</dt>
                    <dd className="mt-1 text-slate-700">{program.idealFor}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock aria-hidden className="size-5 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Duration</dt>
                    <dd className="mt-1 text-slate-700">{program.duration}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Layers aria-hidden className="size-5 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Aptitude &amp; soft skills
                    </dt>
                    <dd className="mt-1 text-slate-700">
                      {program.includesAptitude === "Included" ? "Included in the program" : "Can be added on request"}
                    </dd>
                  </div>
                </div>
              </dl>
              <ButtonLink href="/contact" arrow>
                Get a proposal
              </ButtonLink>
            </div>
            <p className="px-2 text-sm text-slate-500">
              Programs can be customised to your college’s requirements, student skill levels and placement
              objectives.
            </p>
          </aside>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow="Related programs" title="Combine programs for a complete pathway" />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <ProgramCard key={p.slug} program={p} />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner title={`Bring ${program.short} to your campus`} />
    </>
  );
}
