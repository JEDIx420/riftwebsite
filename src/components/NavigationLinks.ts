import {
  Files,
  BadgeDollarSign,
  Table2,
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
  usage: Files,
  charges: BadgeDollarSign,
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
  { title: "Agentic reconciliation", href: "/agentic-reconciliation/", icon: BotMessageSquare },
  { title: "Test results", href: "/benchmarks/", icon: Database },
  { title: "Reconciliation lab", href: "/reconciliation-lab/", icon: Table2 },
  { title: "Security", href: "/security/", icon: LockKeyhole },
];

export const resources = [
  { title: "Developer guide", href: "/developers/", icon: SquareTerminal },
  { title: "Field notes", href: "/insights/", icon: BookOpenText },
  { title: "Pricing and licensing", href: "/licensing/", icon: FileCheck2 },
  { title: "For investors", href: "/investors/", icon: Users },
];
