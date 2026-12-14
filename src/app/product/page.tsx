import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Closing } from "@/components/Section";
import { Comparison } from "@/components/Example";
import { pageMeta } from "@/content/site";
import { useCases } from "@/content/useCases";
import styles from "./product.module.css";

export const metadata = pageMeta(
  "/product/",
  "How agentic reconciliation works",
  "Rift pairs matching records across systems, tests explanations for the differences and gives you a list of exceptions to investigate.",
);

const questions = [
  [
    "What can we compare?",
    "Start with CSV, TSV, JSON, JSON Lines, Parquet or a PostgreSQL table or view. For other systems, use a supported export or discuss a custom connector. You decide which fields matter.",
  ],
  [
    "What if two records have the same ID?",
    "You can pair records using several fields together, like an invoice number and line number. If there’s no reliable ID, Rift can compare how many times each full record appears on either side.",
  ],
  [
    "Will Rift change our records?",
    "Rift reads the source data and writes a separate report. Your team can check the proposed explanation, approve a fix in the original system and run the comparison again.",
  ],
  [
    "Does an AI model have to see our data?",
    "You can run the comparison and test rules locally without a language model. If you connect an AI agent, your integration decides which details it can see.",
  ],
  [
    "How big is the local AI model?",
    "We’re planning model sizes from 1 to 10 billion parameters so teams can choose one that fits their hardware. Our agent handoff pilot included a 1.7 billion parameter model running locally with Ollama.",
  ],
  [
    "Can the agent approve a refund or change a permission?",
    "Rift gives the agent a report of what changed. The people and processes you already trust stay responsible for changes to accounts, permissions and payments.",
  ],
  [
    "How do we get started?",
    "Pick two reports you already compare and one example of a difference you care about. Describe that workflow when you request early access. Keep the files in your own environment.",
  ],
];

export default function ProductPage() {
  return (
    <>
      <div className="fade">
        <section className="wrap section side-by-side">
          <div>
            <h1>
              Two systems.
              <br /> One <em>clear answer.</em>
            </h1>
            <p className="lead">
              Imagine moving a price list from cents to dollars. Every number looks different. Rift can
              test the conversion across the entire list and tell you which prices still look wrong.
            </p>
            <Link href="/contact/" className="button">
              Get early access <ArrowRight size={18} />
            </Link>
          </div>
          <Comparison item={useCases.find((c) => c.slug === "data-engineering")!} />
        </section>
      </div>
      <section className="wrap process">
        <h2 className="heading">
          From two files to <em>one exception.</em>
        </h2>
        <ol className="steps">
          <li>
            <span>01</span>
            <h3>Match the records</h3>
            <p>
              Give Rift two exports. A shared field like an order ID pairs the rows, even when they
              arrive in different orders.
            </p>
          </li>
          <li>
            <span>02</span>
            <h3>Test the explanation</h3>
            <p>
              Rift can look for a pattern or check a rule you supply. Here, dividing each price by 100
              explains two of the three changes.
            </p>
          </li>
          <li>
            <span>03</span>
            <h3>Review what’s left</h3>
            <p>
              Order 103 shows $490 instead of $49. Send the ID and the two values to the team responsible
              for the migration.
            </p>
          </li>
        </ol>
      </section>
      <section className="soft" id="agents">
        <div className="wrap section side-by-side">
          <div>
            <h2 className="heading">
              Agentic reconciliation <em>on your terms.</em>
            </h2>
            <p className="lead">
              An agent can run a comparison, suggest a reason for the differences and ask Rift to verify
              it. Rift checks every record against the rule and returns the exceptions.
            </p>
            <p className="lead">
              We’re bundling Rift with a local model that runs inside your network. The agent can
              investigate on its own, and your team keeps control of approvals.
            </p>
            <Link href="/developers/" className="text-link">
              Try the developer example <ArrowRight size={17} />
            </Link>
          </div>
          <div className={styles.conversation}>
            <span>Example workflow · Order migration</span>
            <div>
              <b>Team</b>
              <p>Can we switch to the new price list?</p>
            </div>
            <div>
              <b>AI agent</b>
              <p>
                These amounts look like cents converted to dollars. I’ll check that against all three
                orders.
              </p>
            </div>
            <div>
              <b>Rift</b>
              <p>Two prices follow the rule. Order 103 is $441 higher than expected.</p>
            </div>
            <div>
              <b>AI agent</b>
              <p>I’d hold the switch until the team checks order 103.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap section side-by-side">
        <div>
          <h2 className="heading">
            A few practical <em>questions.</em>
          </h2>
          <p className="lead">
            Run Rift where your data lives. Keep your existing systems and approval process.
          </p>
          <Link href="/security/" className="text-link">
            How data stays in your control <ArrowRight size={17} />
          </Link>
          <p className="lead">
            Planning a local deployment? Read{" "}
            <a
              className={styles.guide}
              href="https://eagleeyesystems.in/blog/private-ai-infrastructure-enterprise-architecture-guide"
            >
              Eagle Eye’s private AI architecture guide
            </a>{" "}
            or{" "}
            <Link className={styles.guide} href="/benchmarks/#agents">
              see our local model pilot
            </Link>
            .
          </p>
        </div>
        <div className={styles.faq}>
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
      <Closing />
    </>
  );
}
