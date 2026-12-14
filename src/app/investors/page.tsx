import Link from "next/link";
import { ArrowRight, Check, Pause } from "lucide-react";
import { pageMeta } from "@/content/site";
import { Closing } from "@/components/Section";
import { Metric } from "@/components/Metric";
import styles from "./investors.module.css";

export const metadata = pageMeta(
  "/investors/",
  "For investors",
  "Rift is building record-level verification into enterprise data and agent workflows. Explore our tests and request a briefing.",
);

function Handoffs() {
  return (
    <figure className={styles.handoffs}>
      <figcaption>
        AI handoff pilot <span>Two agents, five scenarios each</span>
      </figcaption>
      <div className={styles.flow}>
        <div data-metric="">
          <strong>
            <Metric value="10" />
          </strong>
          Handoffs
        </div>
        <svg viewBox="0 0 275 180" fill="none" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => {
            const y = 49.5 + i * 9;
            const end = i < 4 ? 31.5 + i * 9 : 112.5 + (i - 4) * 9;
            return (
              <path
                key={i}
                pathLength={1}
                d={`M4 ${y} H40 C140 ${y} 124 ${end} 225 ${end} H271`}
                stroke={i < 4 ? "#148477" : "#346eeb"}
                strokeWidth="5"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <div className={styles.outcomes}>
          <div data-metric="">
            <strong>
              <Metric value="4" />
              <Check size={20} />
            </strong>
            Passed
          </div>
          <div data-metric="">
            <strong>
              <Metric value="6" />
              <Pause size={17} />
            </strong>
            Held back
          </div>
        </div>
      </div>
      <p>
        Rift stopped six handoffs where the latest edit failed a test, lacked a current result or
        was missing a required review.
      </p>
      <Link href="/benchmarks/#agents" className="text-link">
        Inspect the pilot <ArrowRight size={16} />
      </Link>
    </figure>
  );
}

export default function InvestorsPage() {
  return (
    <>
      <section className={styles.sky}>
        <div className={"wrap section " + styles.thesis}>
          <div>
            <h1>
              Who checks <em>the agent?</em>
            </h1>
            <p className="lead">
              As AI takes on more work, the person signing off needs evidence. Rift checks the
              records behind an agent’s answer before a team acts on it.
            </p>
            <Link href="/contact/?intent=investor" className="button">
              Request a briefing <ArrowRight size={18} />
            </Link>
          </div>
          <Handoffs />
        </div>
      </section>
      <section className={"wrap section " + styles.focus}>
        <h2 className="heading">
          From a billing error <em>to an AI handoff.</em>
        </h2>
        <div>
          <div data-reveal="">
            <h3>Start with the cost of a mistake</h3>
            <p className="lead">
              A billing migration can preserve every invoice total and still overcharge a customer.
              We tested 195,679 transaction rows and caught errors as small as a penny.
            </p>
            <Link className="text-link" href="/benchmarks/#migration">
              Explore the migration study <ArrowRight size={16} />
            </Link>
          </div>
          <div data-reveal="">
            <h3>Put local AI on the investigation</h3>
            <p className="lead">
              We’re building an agent that can group recurring errors, propose a cause and use Rift
              to check the explanation against the full dataset. The team can focus on exceptions
              that still need a decision.
            </p>
            <Link className="text-link" href="/product/#agents">
              See the agent workflow <ArrowRight size={16} />
            </Link>
          </div>
          <div data-reveal="">
            <h3>Measure value in a private evaluation</h3>
            <p className="lead">
              We want to measure time saved per investigation and how many exceptions a team still
              reviews by hand. Our commercial model combines enterprise licensing with integration
              work where needed.
            </p>
            <Link className="text-link" href="/licensing/">
              How licensing works <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <Closing
        title="Take a closer look at Rift."
        text="Talk to Eagle Eye about the test results, the plans for local AI and how we’re preparing for enterprise evaluations."
        action="Request an investor briefing"
        href="/contact/?intent=investor"
      />
    </>
  );
}
