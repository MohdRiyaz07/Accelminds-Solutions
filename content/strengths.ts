export type StrengthIcon =
  | "platform"
  | "assessment"
  | "report"
  | "trainer"
  | "support"
  | "content"
  | "contest";

export const strengths: { icon: StrengthIcon; title: string; description: string }[] = [
  {
    icon: "platform",
    title: "In-house Learning Platform",
    description: "A dedicated platform for learning, coding practice and assessments.",
  },
  {
    icon: "assessment",
    title: "Daily Assessments",
    description: "Regular tests to measure student learning and improvement.",
  },
  {
    icon: "report",
    title: "Progress Reporting",
    description: "Assessment reports and student performance tracking shared with college management.",
  },
  {
    icon: "trainer",
    title: "Dedicated In-house Trainers",
    description: "Training delivered by AccelMinds' own trainers, not outsourced freelancers.",
  },
  {
    icon: "support",
    title: "Student Support",
    description: "Regular doubt-clearing sessions and follow-up through student communication groups.",
  },
  {
    icon: "content",
    title: "Industry-Oriented Content",
    description: "Training material built around industry requirements and recruitment patterns.",
  },
  {
    icon: "contest",
    title: "Coding Contests",
    description: "Coding challenges and contests that encourage practical problem-solving.",
  },
];

export const engagementSteps = [
  {
    title: "Understand",
    description: "We study your students' skill levels, departments and placement goals.",
  },
  {
    title: "Customise",
    description: "We recommend a program and finalise modules, duration and schedule with you.",
  },
  {
    title: "Train & assess",
    description: "In-house trainers deliver sessions while students practise and test daily on the platform.",
  },
  {
    title: "Report & improve",
    description: "College management gets performance reports, and we adjust training to close the gaps.",
  },
];
