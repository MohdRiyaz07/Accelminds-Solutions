"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { programs } from "@/content/programs";

const goals = [
  { goal: "Get students industry-ready and interview-confident", slug: "irtp" },
  { goal: "Crack placement tests: DSA, SQL and aptitude", slug: "beyond-basics" },
  { goal: "Prepare for product-based companies", slug: "super-pack" },
  { goal: "Prepare for a specific recruitment drive", slug: "company-specific" },
  { goal: "Build real projects and a portfolio", slug: "development" },
];

/** "What do your students need?" → recommended program. */
export function ProgramFinder() {
  const [slug, setSlug] = useState(goals[1].slug);
  const program = programs.find((p) => p.slug === slug)!;

  return (
    <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white lg:grid-cols-[1fr_1.25fr]">
      <fieldset className="flex flex-col gap-2 border-b border-slate-200 p-6 sm:p-8 lg:border-r lg:border-b-0">
        <legend className="mb-4 text-sm font-semibold text-slate-500">What do your students need most?</legend>
        {goals.map((g) => {
          const selected = g.slug === slug;
          return (
            <label
              key={g.slug}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-600 ${
                selected ? "border-brand-600 bg-brand-50 text-brand-800" : "border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="goal"
                value={g.slug}
                checked={selected}
                onChange={() => setSlug(g.slug)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                  selected ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300"
                }`}
              >
                {selected && <Check className="size-3" />}
              </span>
              {g.goal}
            </label>
          );
        })}
      </fieldset>

      <div key={program.slug} aria-live="polite" className="animate-fade-in flex flex-col gap-6 p-6 sm:p-10">
        <div>
          <p className="text-sm font-semibold text-brand-600">Recommended · Program 0{program.number}</p>
          <h3 className="mt-2 text-3xl font-bold text-ink">{program.name}</h3>
          <p className="mt-3 leading-relaxed text-slate-600">{program.description}</p>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {program.keyAreas.slice(0, 6).map((k) => (
            <li key={k} className="flex items-start gap-2.5 text-sm text-slate-700">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
              {k}
            </li>
          ))}
        </ul>
        <dl className="flex flex-wrap gap-x-10 gap-y-3 border-t border-slate-100 pt-5 text-sm">
          <div>
            <dt className="text-slate-400">Duration</dt>
            <dd className="font-semibold text-ink">{program.duration.split(":")[0]}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Aptitude & soft skills</dt>
            <dd className="font-semibold text-ink">{program.includesAptitude}</dd>
          </div>
        </dl>
        <div className="mt-auto flex flex-wrap gap-3">
          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            View {program.short} <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-ink hover:bg-slate-50"
          >
            Compare all programs
          </Link>
        </div>
      </div>
    </div>
  );
}
