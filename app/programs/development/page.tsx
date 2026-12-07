import type { Metadata } from "next";
import { ProgramDetail } from "@/components/program-detail";
import { getProgram } from "@/content/programs";

const program = getProgram("development");

export const metadata: Metadata = {
  title: program.short === program.name ? program.name : `${program.short}: ${program.name}`,
  description: program.description,
  alternates: { canonical: "/programs/development" },
};

export default function Page() {
  return <ProgramDetail program={program} />;
}
