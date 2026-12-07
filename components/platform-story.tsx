"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Activity, ChartColumn, ClipboardCheck, CodeXml, LayoutDashboard, Trophy, Users } from "lucide-react";

const steps = [
  {
    icon: LayoutDashboard,
    label: "College dashboard",
    title: "Your whole college at a glance",
    text: "Students, live assessments, submission activity and the pass / fail mix, in one command center.",
    image: "/platform/dashboard.jpg",
  },
  {
    icon: ClipboardCheck,
    label: "Assessments",
    title: "Daily tests from organised question banks",
    text: "Aptitude, technical, coding and custom banks with nested topics, pass marks, durations and attempt limits.",
    image: "/platform/question-bank.jpg",
  },
  {
    icon: CodeXml,
    label: "Coding lab",
    title: "Problems tagged by topic, difficulty and company",
    text: "Students write, run and test code in the browser and practise on a curated problem library.",
    image: "/platform/problems.jpg",
  },
  {
    icon: Trophy,
    label: "Leaderboards",
    title: "Healthy competition that keeps students practising",
    text: "College and batch leaderboards, external coding-profile rankings and hackathons.",
    image: "/platform/leaderboard.jpg",
  },
  {
    icon: Users,
    label: "Batches",
    title: "Organised the way your college runs",
    text: "Departments, batches and cross-department groups, with bulk student import and trainer accounts.",
    image: "/platform/batches.jpg",
  },
  {
    icon: ChartColumn,
    label: "Reports",
    title: "Excel reports management actually reads",
    text: "Student 360°, assignment deliveries, problem performance, course progress and batch reports.",
    image: "/platform/report-studio.jpg",
  },
  {
    icon: Activity,
    label: "Activity",
    title: "Engagement trends without intrusive tracking",
    text: "An active-learning heatmap, language usage and assignment completion, at college level.",
    image: "/platform/student-activity.jpg",
  },
];

/** Scroll-telling: feature copy scrolls on the left, the matching screen stays pinned on the right. */
export function PlatformStory() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <ol className="flex flex-col gap-6 lg:gap-0">
        {steps.map(({ icon: Icon, label, title, text, image }, i) => {
          const on = i === active;
          return (
            <li
              key={label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-index={i}
              className="flex flex-col justify-center lg:min-h-[48vh]"
            >
              <div
                className={`rounded-3xl border p-6 transition duration-500 sm:p-8 ${
                  on ? "border-white/15 bg-white/[0.06]" : "border-white/5 bg-transparent lg:opacity-40"
                }`}
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-brand-200">
                  <span
                    className={`flex size-8 items-center justify-center rounded-xl transition ${
                      on ? "bg-brand-600 text-white" : "bg-white/10 text-brand-200"
                    }`}
                  >
                    <Icon aria-hidden className="size-4" />
                  </span>
                  {String(i + 1).padStart(2, "0")} · {label}
                </p>
                <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate-300">{text}</p>
                <div className="mt-6 overflow-hidden rounded-xl ring-1 ring-white/10 lg:hidden">
                  <Image src={image} alt={`${label} on the AccelMinds Learning Platform`} width={1600} height={770} sizes="100vw" className="h-auto w-full" />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-15rem)]">
          <div className="relative">
            <div aria-hidden className="absolute -inset-8 rounded-[2.5rem] bg-brand-600/30 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-white/20">
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-red-300" />
                <span className="size-2.5 rounded-full bg-amber-300" />
                <span className="size-2.5 rounded-full bg-emerald-300" />
                <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-slate-400 ring-1 ring-slate-200">
                  AccelMinds Learning Platform · {steps[active].label}
                </span>
              </div>
              <div className="relative aspect-[1600/770]">
                {steps.map((s, i) => (
                  <Image
                    key={s.image}
                    src={s.image}
                    alt={i === active ? `${s.label} on the AccelMinds Learning Platform` : ""}
                    fill
                    sizes="55vw"
                    className={`object-cover object-top transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-1.5" aria-hidden>
            {steps.map((s, i) => (
              <span
                key={s.label}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-white" : "w-1.5 bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
