import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Closing } from "@/components/Section";
import { ComparisonHero } from "../solutions/ComparisonHero";
import { RuleCheck } from "./RuleCheck";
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
  const sample = useCases.find((item) => item.slug === "data-engineering")!;
  return (
    <>
      <ComparisonHero item={sample}>
        <h1>
          Two systems.
          <br /> One <em>clear answer.</em>
        </h1>
        <p className="lead">
          You move a price list from cents to dollars. Every number changes. Rift matches the orders
          by ID and shows you which prices the conversion can’t explain.
        </p>
        <div className={styles.actions}>
          <Link href="/contact/" className="button">
            Get early access <ArrowRight size={18} />
          </Link>
          <a className="text-link" href="#agents">
            See how AI helps <ArrowDown size={17} />
          </a>
        </div>
      </ComparisonHero>

      <section className={"wrap section " + styles.investigation} id="agents">
        <div>
          <h2 className="heading">
            The agent proposes. <em>Rift checks.</em>
          </h2>
          <p className="lead">
            We’re pairing Rift with a local AI model that can investigate a question like “Can we
            switch to the new price list?”
          </p>
          <p className="lead">
            The agent would spot the change in units, propose dividing by 100 and ask Rift to check
            every order. Then it could draft a review note with the exact price difference.
          </p>
          <p className={styles.challenge}>
            Try dividing by 10 instead. A rule can fit one order perfectly and still fail the rest.
          </p>
        </div>
        <RuleCheck rows={sample.rows} />
      </section>

      <section className="soft">
        <div className={"wrap section " + styles.local} data-reveal>
          <div>
            <h2 className="heading">
              A local AI agent <em>on your servers.</em>
            </h2>
            <p className="lead">
              We plan to bundle Rift with models ranging from 1 to 10 billion parameters. Choose a
              model that fits your hardware and decide which records it can read.
            </p>
            <Link className="text-link" href="/benchmarks/#agents">
              See the local model pilot <ArrowRight size={17} />
            </Link>
          </div>
          <div className={styles.tasks}>
            {[
              [
                "agent-migrations",
                "Before a campaign",
                "Check whether an agent lost any customer opt-outs during an import.",
              ],
              [
                "cloud",
                "When a bill arrives",
                "Trace a missing discount to the service and rate behind the overcharge.",
              ],
              [
                "cybersecurity",
                "After a team transfer",
                "Find a permission that outlived an approval and flag it for the app owner.",
              ],
            ].map(([slug, title, task]) => (
              <Link key={slug} href={`/solutions/${slug}/`}>
                <h3>{title}</h3>
                <p>{task}</p>
                <ArrowUpRight size={22} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={"wrap section " + styles.questions}>
        <div>
          <h2 className="heading">
            A few practical <em>questions.</em>
          </h2>
          <div className={styles.guides}>
            <Link href="/developers/" className="text-link">
              Try the developer example <ArrowRight size={17} />
            </Link>
            <Link href="/security/" className="text-link">
              Explore data controls <ArrowRight size={17} />
            </Link>
            <a
              className="text-link"
              href="https://eagleeyesystems.in/blog/private-ai-infrastructure-enterprise-architecture-guide"
            >
              Eagle Eye’s private AI architecture guide <ArrowUpRight size={17} />
            </a>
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
      <Closing />
    </>
  );
}
