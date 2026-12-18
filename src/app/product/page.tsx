import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Closing } from "@/components/Section";
import { ComparisonHero } from "../solutions/ComparisonHero";
import { ReviewHistory } from "@/components/PayoutReview";
import { RuleCheck } from "./RuleCheck";
import { pageMeta } from "@/content/site";
import { useCases } from "@/content/useCases";
import styles from "./product.module.css";

export const metadata = pageMeta(
  "/product/",
  "Payment exception investigation and sign-off",
  "Trace a payment exception from the first hold through a corrected export, independent review and sign-off. See what happens when a bank file changes.",
);

const steps = [
  {
    title: "1. Choose the datasets",
    task: "Take the old ledger and the new one at the same cutoff. Choose the transaction ID that identifies each entry.",
    href: "/solutions/banking/",
  },
  {
    title: "2. Compare and verify",
    task: "Rift pairs the entries by ID, even when their order changes. It checks the fields you selected, from amounts to posting dates.",
    href: "/developers/#files",
  },
  {
    title: "3. Investigate what changed",
    task: "Review the counts, affected IDs and changed fields. Trace an unexpected balance to its entries, fix the source of the error and check again.",
    href: "/developers/#report",
  },
];

const questions = [
  [
    "Do we need to move data to a new service?",
    "Run Rift on a machine you control with read access to both datasets. Your team decides who can see results, where temporary files are written and how long to keep them. If the systems are separate, plan where the two snapshots can meet.",
  ],
  [
    "Can we compare two systems that store data differently?",
    "Yes, if you can identify corresponding records and agree on the meaning of each field. Prepare the expected values for approved changes such as a currency conversion. A matching result cannot expose a mistake already present on both sides.",
  ],
  [
    "When can a repeat check save work?",
    "When a few files change and groups of records are independent. For supported multi-file Parquet datasets, Rift reads the contents of every file again. It compares the groups affected by a change and reuses verified results for the rest. If all the ID ranges overlap, it may need to compare everything.",
  ],
  [
    "How much could we save?",
    "Measure the same job on the same data. Count the cost of preparing and moving the data as well as compute time, storage and manual review. A reduction in processor time only lowers your bill if your pricing and workload allow it.",
  ],
  [
    "What would we test in a pilot?",
    "Choose a real migration, settlement or recurring check with a known issue. Compare Rift’s findings with your existing results. Change one file, repeat the check and measure both runs on your own infrastructure.",
  ],
];

export default function ProductPage() {
  const conversion = useCases.find((item) => item.slug === "data-engineering")!;
  return (
    <>
      <ComparisonHero panel={<ReviewHistory />}>
        <h1>
          What still needs review <em>before you sign?</em>
        </h1>
        <p className="lead">
          Follow a $5.50 difference from the analyst’s first check to the
          controller’s approval. Step through the sample history to see why
          a replacement bank file reopens the review.
        </p>
        <div className={styles.actions}>
          <Link href="/contact/?intent=payments" className="button">
            Request a settlement pilot <ArrowRight size={18} />
          </Link>
          <a className="text-link" href="#workflow">
            See how it works <ArrowDown size={17} />
          </a>
        </div>
      </ComparisonHero>
      <section
        className={"wrap section " + styles.local}
        id="workflow"
        data-reveal
      >
        <div>
          <h2 className="heading">
            From payment files <em>to sign-off.</em>
          </h2>
          <p className="lead">
            Start with a processor report, bank statement and ledger export.
            Agree on the cutoff and currency. Verify each file’s counts and totals,
            then trace any difference to its batch and original entries.
          </p>
          <Link className="text-link" href="/solutions/payments/">
            Investigate the $5.50 gap <ArrowRight size={16} />
          </Link>
        </div>
        <div>
          <h3>Payment operations checks the evidence</h3>
          <p className="lead">
            Ask whether omitted fees explain the gap. In the practice run, Rift’s
            PGDS engine checks that idea against all six batches. One matched payout
            disproves the rule. The analyst can propose a correction for review.
          </p>
          <h3>A separate reviewer signs off</h3>
          <p className="lead">
            A reviewer checks the revised totals and signs the balanced run.
            Keep an evidence export with the source references and decision.
            A new file needs fresh approval. The private evaluation does
            not post changes to your ledger.
          </p>
          <Link className="text-link" href="/security/#model-access">
            Review data access <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className={"wrap section " + styles.local} data-reveal>
        <div>
          <h2 className="heading">
            Did every entry <em>make the move?</em>
          </h2>
          <p className="lead">
            When Finance changes systems, a matching closing balance can hide a
            missing payment and a duplicate of the same amount. A full
            comparison checks each entry before the new ledger goes live.
          </p>
          <p className="lead">
            If a correction arrives tomorrow, Rift can reuse work from the first
            comparison. In the laptop test, one file changed and 99 of 100
            groups kept their verified results.
          </p>
          <Link className="text-link" href="/reconciliation-lab/#incremental">
            Try the one-file recheck <ArrowRight size={17} />
          </Link>
        </div>
        <div className={styles.tasks}>
          {steps.map(({ href, title, task }) => (
            <Link key={href} href={href}>
              <h3>{title}</h3>
              <p>{task}</p>
              <ArrowUpRight size={22} />
            </Link>
          ))}
        </div>
      </section>
      <section className="soft" id="agents">
        <div className={"wrap section " + styles.investigation}>
          <div>
            <h2 className="heading">
              Could one rule <em>explain the change?</em>
            </h2>
            <p className="lead">
              A warehouse migration turns 4,900 cents into $490. Dividing by ten
              explains that order. Try the same rule on the other two.
            </p>
            <p className={styles.challenge}>
              In a separate experiment, Rift tested a proposed pricing rule
              against a billion pairs and found one exception outside the
              original sample.
            </p>
            <p className="lead">
              For payment investigations, an assistant can select a check.
              PGDS tests the arithmetic against the records. Your team decides
              whether a change was authorised.
            </p>
            <Link className="text-link" href="/benchmarks/#shuffled">
              Read the pricing rule experiment <ArrowRight size={17} />
            </Link>
          </div>
          <RuleCheck rows={conversion.rows} />
        </div>
      </section>
      <section className={"wrap section " + styles.questions}>
        <div>
          <h2 className="heading">
            Planning <em>your first check.</em>
          </h2>
          <div className={styles.guides}>
            <Link href="/agentic-reconciliation/" className="text-link">
              Explore agentic reconciliation <ArrowRight size={17} />
            </Link>
            <Link href="/developers/#manifest" className="text-link">
              Run a multi-file comparison <ArrowRight size={17} />
            </Link>
            <Link href="/security/" className="text-link">
              Explore data controls <ArrowRight size={17} />
            </Link>
            <Link href="/benchmarks/#billion" className="text-link">
              See the billion-row test <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div className={styles.faq} data-reveal>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={20} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <Closing title="Test a settlement you’ve already closed."
        text="Compare exception lists, active review time and the evidence behind each decision. Start with two exports. We scope three-source checks separately."
        href="/contact/?intent=payments" action="Request a settlement pilot" />
    </>
  );
}
