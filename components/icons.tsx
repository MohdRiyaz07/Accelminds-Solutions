import {
  BookOpen,
  Briefcase,
  ChartColumn,
  ClipboardCheck,
  CodeXml,
  LayoutDashboard,
  MessagesSquare,
  Monitor,
  Rocket,
  Target,
  Trophy,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import type { ProgramIcon } from "@/content/programs";
import type { StrengthIcon } from "@/content/strengths";

export const programIcons: Record<ProgramIcon, LucideIcon> = {
  briefcase: Briefcase,
  code: CodeXml,
  rocket: Rocket,
  target: Target,
  monitor: Monitor,
};

export const strengthIcons: Record<StrengthIcon, LucideIcon> = {
  platform: LayoutDashboard,
  assessment: ClipboardCheck,
  report: ChartColumn,
  trainer: UserCheck,
  support: MessagesSquare,
  content: BookOpen,
  contest: Trophy,
};
