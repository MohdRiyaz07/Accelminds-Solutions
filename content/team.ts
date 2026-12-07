export type TeamIcon = "code" | "aptitude" | "communication" | "projects" | "platform" | "success";

/**
 * Team bios shown on /about (no photos).
 * To list individual people instead, set `name` to the person's name and `title` to their role.
 */
export const team: { name: string; title: string; icon: TeamIcon; bio: string }[] = [
  {
    name: "Technical Training Team",
    title: "Programming · DSA · DBMS & SQL",
    icon: "code",
    bio: "In-house trainers who teach programming in Python, Java and C, data structures and algorithms, and DBMS and SQL, from fundamentals to the advanced problem-solving product companies expect.",
  },
  {
    name: "Aptitude Training Team",
    title: "Quantitative · Logical · Verbal",
    icon: "aptitude",
    bio: "Specialists in quantitative aptitude, logical reasoning and verbal ability who prepare students for the online assessments used in campus recruitment.",
  },
  {
    name: "Soft Skills & Career Readiness Team",
    title: "Communication · Interviews · Workplace skills",
    icon: "communication",
    bio: "Trainers focused on workplace communication, professional skills and interview preparation, who help students present themselves with confidence.",
  },
  {
    name: "Development & Project Mentors",
    title: "Full stack · Mobile · Real-time projects",
    icon: "projects",
    bio: "Developers who mentor students through Python and Java full-stack, mobile application development and real-time projects, from design to a working application.",
  },
  {
    name: "Platform & Technology Team",
    title: "AccelMinds Learning Platform",
    icon: "platform",
    bio: "The engineers behind the AccelMinds Learning Platform, which runs assessments, the coding lab, leaderboards, hackathons and the reports colleges rely on.",
  },
  {
    name: "Program & Student Success Team",
    title: "Planning · Coordination · Reporting",
    icon: "success",
    bio: "Plans each engagement with the college, coordinates schedules and trainers, runs doubt-clearing and follow-up groups, and shares progress reports with management.",
  },
];
