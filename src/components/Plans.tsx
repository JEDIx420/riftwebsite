import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./finance.module.css";
const plans = [
  ["Explorer", "Free", "Try the browser examples with sample data."],
  ["Professional", "$199", "per month for a small finance team."],
  ["Business", "$799", "per month for a growing payments operation."],
  [
    "Enterprise",
    "From $20,000",
    "per year for private deployment and dedicated support.",
  ],
];
export function Plans({ home = false }: { home?: boolean }) {
  return (
    <section
      className={"wrap " + styles.pricing}
      {...(home ? { "data-chapter": "" } : {})}
      id="pricing"
    >
      <div className={styles.kicker}>Indicative pricing · USD</div>
      {home ? (
        <h2 className="heading">
          Predictable pricing. <em>Run as often as you need.</em>
        </h2>
      ) : (
        <h1>
          Pricing for <em>your team.</em>
        </h1>
      )}
      <p className="lead">
        We’re testing flat licences by team or deployment. No proposed per-row
        fee. You provide the compute.
      </p>
      {!home && <h2 className="sr-only">Indicative plans</h2>}
      <div className={styles.plans}>
        {plans.map(([title, amount, desc], i) => (
          <article key={title}>
            <h3>{title}</h3>
            <strong>{amount}</strong>
            <p>{desc}</p>
            <Link
              href={i === 0 ? "/#how-it-works" : "/contact/?intent=payments&plan=" + title.toLowerCase()}
            >
              {i === 0 ? "Try the sample" : "Discuss " + title}
              <ArrowRight size={15} />
            </Link>
          </article>
        ))}
      </div>
      <div className={styles.pilot}>
        <div>
          <strong>Private pilot · $500–$1,500</strong>
          <p>
            Two exports and one resolved discrepancy. Compare accuracy, review time
            and sign-off with your current process. We scope three-source checks,
            integrations and cloud AI separately. Ask about credit towards an annual licence.
          </p>
        </div>
        <Link className="button" href="/contact/?intent=payments">
          Request a settlement pilot <ArrowRight size={17} />
        </Link>
      </div>
      <p className={styles.fine}>
        Proposed prices for planning. Scope, implementation fees, pilot credit
        and licence terms require a written agreement.{" "}
        {home ? (
          <Link href="/licensing/#calculator">Calculate your return →</Link>
        ) : (
          <a href="#evaluation">Review licence terms →</a>
        )}
      </p>
    </section>
  );
}
