export type ProgramIcon = "briefcase" | "code" | "rocket" | "target" | "monitor";

export type Program = {
  slug: string;
  number: number;
  short: string;
  name: string;
  icon: ProgramIcon;
  summary: string;
  description: string;
  idealFor: string;
  duration: string;
  includesAptitude: "Included" | "On request";
  focus: string;
  keyAreas: string[];
  outcomes: string[];
  note?: string;
};

export const programs: Program[] = [
  {
    slug: "irtp",
    number: 1,
    short: "IRTP",
    name: "Industry Readiness Training Program",
    icon: "briefcase",
    summary: "Prepare students for industry expectations and professional environments.",
    description:
      "A career-readiness program designed to prepare students for industry expectations and professional environments, from workplace communication to interview preparation.",
    idealFor: "Students getting ready to step into professional workplaces and recruitment processes.",
    duration: "Flexible: finalised with your college",
    includesAptitude: "On request",
    focus: "Career readiness",
    keyAreas: [
      "Industry readiness",
      "Workplace communication",
      "Professional skills",
      "Interview preparation",
      "Career awareness",
      "Aptitude and other relevant modules based on college requirements",
    ],
    outcomes: [
      "Students understand what recruiters and workplaces expect",
      "Confident communication in interviews and group discussions",
      "Interview-ready résumés and self-introductions",
      "Progress tracked through regular assessments on the platform",
    ],
  },
  {
    slug: "beyond-basics",
    number: 2,
    short: "Beyond Basics",
    name: "Beyond Basics",
    icon: "code",
    summary: "Technical and placement preparation for students who know programming fundamentals.",
    description:
      "A comprehensive technical and placement preparation program for students who already understand programming fundamentals, covering DSA, DBMS and SQL, aptitude and soft skills.",
    idealFor: "Students who already understand programming fundamentals and are preparing for placements.",
    duration: "Up to 60 hours",
    includesAptitude: "Included",
    focus: "Core DSA, SQL and placement prep",
    keyAreas: [
      "Programming revision (Python / Java / C, as per college requirements)",
      "Data Structures and Algorithms",
      "Arrays, strings, linked lists, stacks, queues, trees and graphs",
      "DBMS and SQL",
      "Advanced SQL",
      "Aptitude training",
      "Soft-skills training",
      "Coding practice and regular assessments",
    ],
    outcomes: [
      "Strong grip on core data structures up to trees and graphs",
      "Confidence with DBMS concepts and SQL queries",
      "Placement-level aptitude and communication skills",
      "Coding practice and assessments tracked on the platform",
    ],
    note: "The program is designed for a maximum of 60 hours. Advanced DSA topics beyond trees and graphs are covered in Super Pack.",
  },
  {
    slug: "super-pack",
    number: 3,
    short: "Super Pack",
    name: "Super Pack",
    icon: "rocket",
    summary: "Advanced preparation for challenging technical recruitment and product companies.",
    description:
      "An advanced technical and placement preparation program designed for students targeting challenging technical recruitment processes, particularly product-based companies.",
    idealFor: "Students targeting product-based companies and demanding technical interviews.",
    duration: "Flexible: finalised with your college",
    includesAptitude: "Included",
    focus: "Advanced DSA and product companies",
    keyAreas: [
      "Advanced Data Structures and Algorithms",
      "Advanced problem-solving techniques",
      "Complex coding challenges",
      "Competitive programming practice",
      "Product-company-oriented preparation",
      "Aptitude training",
      "Soft-skills training",
      "Technical assessment preparation",
    ],
    outcomes: [
      "Ability to solve complex, interview-grade coding problems",
      "Competitive programming practice through contests",
      "Preparation aligned to product-company assessments",
      "Aptitude and soft skills built in, not bolted on",
    ],
    note: "Aptitude and soft-skills training are integral parts of this program.",
  },
  {
    slug: "company-specific",
    number: 4,
    short: "Company-Specific",
    name: "Company-Specific Training",
    icon: "target",
    summary: "Targeted preparation aligned to the recruitment patterns of selected companies.",
    description:
      "A targeted training program aligned with the recruitment patterns, assessment formats and technical expectations of selected companies, for both service-based and product-based recruiters.",
    idealFor: "Batches preparing for specific recruitment drives on or off campus.",
    duration: "Flexible: aligned to the recruitment calendar",
    includesAptitude: "Included",
    focus: "Recruitment-pattern practice",
    keyAreas: [
      "Service-based company preparation",
      "Product-based company preparation",
      "Company-specific coding assessments",
      "Technical interview preparation",
      "Aptitude",
      "Verbal ability",
      "Recruitment-pattern-based practice",
    ],
    outcomes: [
      "Practice on assessments that mirror the target company's pattern",
      "Familiarity with each round: aptitude, coding, technical and HR",
      "Company-tagged problems and mock tests on the platform",
      "Clear readiness reports before the drive",
    ],
  },
  {
    slug: "development",
    number: 5,
    short: "Development",
    name: "Development Training Program",
    icon: "monitor",
    summary: "Project-oriented training to build real-world applications.",
    description:
      "A practical, project-oriented training program that enables students to develop real-world applications and gain hands-on software development experience.",
    idealFor: "Students who want hands-on software development experience and a project portfolio.",
    duration: "Flexible: finalised with your college",
    includesAptitude: "On request",
    focus: "Full-stack and mobile projects",
    keyAreas: [
      "Mobile Application Development",
      "Python Full Stack Development",
      "Java Full Stack Development",
      "Frontend and backend development",
      "Database integration",
      "Real-time projects",
      "Practical implementation",
    ],
    outcomes: [
      "Working applications built end to end",
      "Hands-on experience across frontend, backend and databases",
      "Project portfolio students can show recruiters",
      "Mentoring from AccelMinds' in-house trainers",
    ],
  },
];

export function getProgram(slug: string): Program {
  const program = programs.find((p) => p.slug === slug);
  if (!program) throw new Error(`Unknown program: ${slug}`);
  return program;
}
