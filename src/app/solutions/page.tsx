import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ScanLine,
} from "lucide-react";
import { caseIcons } from "@/components/NavigationLinks";
import { Closing } from "@/components/Section";
import { pageMeta } from "@/content/site";
import { priorityCases, relatedCases } from "@/content/useCases";
import { money, payoutExample } from "@/content/payouts";
import { Contours } from "./ComparisonHero";
import styles from "./directory.module.css";

export const metadata = pageMeta(
  "/solutions/",
  "Enterprise data reconciliation",
  "See how to verify a migration, reconcile payments and find billing errors on your own infrastructure. Explore interactive examples with sample records.",
);

const groups = [
  {
    id: "data",
    name: "Migrations",
    question: "Did every record arrive with the right values?",
    items: priorityCases.slice(0, 2),
  },
  {
    id: "finance",
    name: "Finance",
    question: "Do the individual transactions support the totals?",
    items: priorityCases.slice(2, 6),
  },
  {
    id: "technology",
    name: "Sensitive data",
    question: "Can you check sensitive records where they already live?",
    items: priorityCases.slice(6, 9),
  },
  {
    id: "agents",
    name: "Agent workflows",
    question: "Can the reviewer verify what the agent changed?",
    items: priorityCases.slice(9),
  },
].sort((a, b) => Number(b.id === "finance") - Number(a.id === "finance"));

function PaymentPreview() {
  const batches = payoutExample().slice(0, 3);
  return (
    <Link href="/solutions/payments/" className={styles.preview}>
      <table>
        <caption>Sample payouts · USD</caption>
        <thead>
          <tr>
            <th scope="col">Batch</th>
            <th scope="col">Bank</th>
            <th scope="col">Ledger</th>
          </tr>
        </thead>
        <tbody>
          {batches.map(({ id, bank, ledger, matched }) => (
            <tr key={id} data-match={matched}>
              <th scope="row">{id}</th>
              <td>{money(bank)}</td>
              <td>
                {money(ledger)}
                {matched ? (
                  <Check size={16} aria-label="Matches" role="img" />
                ) : (
                  <ScanLine size={16} aria-label="Needs review" role="img" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <span>
        Investigate the $5.50 gap <ArrowRight size={18} />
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
              Did every payment <em>arrive correctly?</em>
            </h1>
            <p className="lead">
              Start with payment settlements, missing credits and billing
              differences. The same local comparison engine also checks
              migrations and other business records.
            </p>
            <nav aria-label="Jump to solutions">
              {groups.map(({ id, name }) => (
                <a key={id} href={"#" + id}>
                  {name} <ArrowDown size={15} />
                </a>
              ))}
            </nav>
          </div>
          <PaymentPreview />
        </div>
      </section>
      <div className={"wrap " + styles.directory}>
        {groups.map(({ id, name, question, items }) => (
          <section key={id} className={styles.group} id={id}>
            <div>
              <h2>{name}</h2>
              <p>{question}</p>
            </div>
            <div>
              {items.map((item) => {
                const Icon = caseIcons[item.slug];
                return (
                  <Link
                    key={item.slug}
                    id={item.slug === id ? undefined : item.slug}
                    href={`/solutions/${item.slug}/`}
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
        <section className={styles.related} id="usage">
          <h2>Related examples</h2>
          <div>
            {relatedCases.map((item) => (
              <Link key={item.slug} href={`/solutions/${item.slug}/`}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
      <Closing
        title="How much work could you save?"
        text="Compare a settlement you’ve already closed. Measure review time, errors caught and the evidence your reviewer needs to sign."
        action="Request a settlement pilot"
        href="/contact/?intent=payments"
      />
    </>
  );
}
