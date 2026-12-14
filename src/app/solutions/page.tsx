import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseIcons } from "@/components/NavigationLinks";
import { Closing } from "@/components/Section";
import { pageMeta } from "@/content/site";
import { useCases } from "@/content/useCases";
import { Contours } from "./ComparisonHero";
import styles from "./directory.module.css";

export const metadata = pageMeta(
  "/solutions/",
  "Use cases",
  "Explore AI reconciliation for banking, cloud bills, cybersecurity access reviews and agent-led migrations. Try comparisons with sample records.",
);

const departments = [
  {
    id: "finance",
    name: "Finance",
    question: "Can we close the books?",
    slugs: ["banking", "payments", "enterprise", "billing"],
  },
  {
    id: "technology",
    name: "AI, cloud & security",
    question: "Did the change go as planned?",
    slugs: ["agent-migrations", "agents", "cloud", "cybersecurity"],
  },
  {
    id: "data",
    name: "Data operations",
    question: "Did the data keep its meaning?",
    slugs: ["data-engineering", "healthcare", "research"],
  },
];

function SettlementPreview() {
  const payments = useCases.find((c) => c.slug === "payments")!;
  return (
    <Link href="/solutions/payments/" className={styles.preview}>
      <div className={styles.fees}>
        <div>
          <span>Processor fees</span>
          {payments.rows.map(([key, amount]) => (
            <strong key={key}>{amount}</strong>
          ))}
        </div>
        <svg aria-hidden="true" viewBox="0 0 160 120" preserveAspectRatio="none" fill="none">
          <path d="M4 20H156 M4 60H156 M4 100H156" stroke="#c1d5e9" strokeDasharray="3 4" />
          <path d="M4 20C84 20 76 60 156 60" />
          <path d="M4 60C84 60 76 20 156 20" />
          <path d="M4 100H156" />
          {[20, 60, 100].map((y) => (
            <g key={y}>
              <circle cx="4" cy={y} r="3.25" />
              <circle cx="156" cy={y} r="3.25" />
            </g>
          ))}
        </svg>
        <div>
          <span>Bank fees</span>
          {payments.rows.map(([key, , amount]) => (
            <strong key={key}>{amount}</strong>
          ))}
        </div>
      </div>
      <p>
        <strong>$32.50</strong>
        <span>Same total</span>
        <strong>$32.50</strong>
      </p>
      <span>
        See where the fees differ <ArrowRight size={18} />
      </span>
    </Link>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <section className={styles.intro}>
        <Contours />
        <div className={"wrap " + styles.split}>
          <div>
            <h1>
              What do you need <em>to check?</em>
            </h1>
            <p className="lead">
              Explore {useCases.length} ways to reconcile records. Pick a decision your team faces
              and try it with sample data.
            </p>
            <nav aria-label="Jump to use cases">
              {departments.map(({ id, name }) => (
                <a key={id} href={"#" + id}>
                  {name} <ArrowDown size={15} />
                </a>
              ))}
            </nav>
          </div>
          <SettlementPreview />
        </div>
      </section>
      <div className={"wrap " + styles.directory}>
        {departments.map(({ id, name, question, slugs }) => (
          <section key={id} className={styles.group} id={id}>
            <div>
              <h2>{name}</h2>
              <p>{question}</p>
            </div>
            <div>
              {slugs.map((slug) => {
                const item = useCases.find((c) => c.slug === slug)!;
                const Icon = caseIcons[slug];
                return (
                  <Link
                    key={slug}
                    href={`/solutions/${slug}/`}
                    className={styles.entry}
                    data-reveal
                  >
                    <Icon strokeWidth={1.6} size={26} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </div>
                    <ArrowUpRight size={22} />
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <Closing
        title="Have another workflow in mind?"
        text="Tell us where your records disagree and which decision depends on the answer."
        action="Talk to the team"
        href="/contact/?intent=general"
      />
    </>
  );
}
