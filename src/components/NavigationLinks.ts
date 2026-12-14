import {
  ArrowLeftRight,
  Bot,
  BotMessageSquare,
  Building2,
  Cloud,
  CreditCard,
  Database,
  FileCheck2,
  FlaskConical,
  HeartPulse,
  Landmark,
  LockKeyhole,
  Receipt,
  ScanSearch,
  ShieldCheck,
  SquareTerminal,
  BookOpenText,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const caseIcons: Record<string, LucideIcon> = {
  agents: Bot,
  "agent-migrations": BotMessageSquare,
  cloud: Cloud,
  cybersecurity: ShieldCheck,
  payments: CreditCard,
  banking: Landmark,
  billing: Receipt,
  enterprise: Building2,
  "data-engineering": Database,
  research: FlaskConical,
  healthcare: HeartPulse,
};

export const productLinks = [
  { title: "How Rift works", href: "/product/", icon: ScanSearch },
  { title: "Agentic reconciliation", href: "/product/#agents", icon: ArrowLeftRight },
  { title: "Security", href: "/security/", icon: LockKeyhole },
];

export const resources = [
  { title: "Developer guide", href: "/developers/", icon: SquareTerminal },
  { title: "Field notes", href: "/insights/", icon: BookOpenText },
  { title: "Licensing", href: "/licensing/", icon: FileCheck2 },
  { title: "For investors", href: "/investors/", icon: Users },
];
