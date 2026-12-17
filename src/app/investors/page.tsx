import Link from "next/link";
import { ArrowRight, Check, Search } from "lucide-react";
import { pageMeta } from "@/content/site";
import { Closing } from "@/components/Section";
import { Metric } from "@/components/Metric";
import styles from "./investors.module.css";

export const metadata = pageMeta(
  "/investors/",
  "Rift for investors",
  "Explore the business behind local enterprise data reconciliation, the billion-record laptop test and opportunities for private deployments and integration.",
);

function RecheckStudy() {
  return (
    <figure className={styles.deliveries}>
      <figcaption>
        One file changed <span>Billion-record laptop test</span>
      </figcaption>
      <div className={styles.flow}>
        <div data-metric="">
          <strong>
            <Metric value="100" />
          </strong>
          Groups
        </div>
        <svg viewBox="0 0 275 180" fill="none" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 100 }, (_, i) => {
            const start = 26 + i * 1.3;
            const end = i === 99 ? 136 : 20 + i * 0.49;
            return (
              <path
                key={i}
                pathLength={1}
                d={`M4 ${start} H40 C140 ${start} 124 ${end} 225 ${end} H271`}
                stroke={i === 99 ? "#1756d4" : "#309486"}
                strokeWidth={i === 99 ? 4 : 0.85}
              />
            );
          })}
        </svg>
        <div className={styles.outcomes}>
          <div data-metric="">
            <strong>
              <Metric value="99" />
              <Check size={20} />
            </strong>
            Reused
          </div>
          <div data-metric="">
            <strong>
              <Metric value="1" />
              <Search size={18} />
            </strong>
            Rechecked
          </div>
        </div>
      </div>
      <p>
        Rift compared two synthetic datasets with a billion records each on a laptop. After we
        replaced a file, it read every file again and reused the results for 99 groups.
      </p>
      <Link href="/benchmarks/#recheck" className="text-link">
        Inspect the test <ArrowRight size={16} />
      </Link>
    </figure>
  );
}

const opportunities = [
  [
    "Where the cost builds up",
    "A bank may reconcile payments every night. A retailer may run the same migration checks after every rehearsal. As transaction history grows, each full rerun can consume more compute and extend the time before the team can close its books.",
    "See enterprise applications",
    "/solutions/",
  ],
  [
    "What an enterprise can measure",
    "Start with a workload the team already runs, such as matching two ledgers. Compare the findings, processing time, memory and data movement on its own infrastructure. The financial case depends on the company’s actual pricing and operating costs.",
    "Review the benchmark",
    "/benchmarks/",
  ],
  [
    "How private deployments could generate revenue",
    "A technical evaluation can lead to a commercial licence for a private deployment. Integrations with existing data pipelines, implementation and ongoing support are additional opportunities, scoped with each customer.",
    "Explore licensing",
    "/licensing/",
  ],
  [
    "Where research could help",
    "Once a team knows which records differ, it still needs to understand why. We’re testing ways to identify recurring changes, verify proposed explanations and help reviewers investigate using local AI.",
    "Read the research",
    "/insights/",
  ],
];

export default function InvestorsPage() {
  return (
    <>
      <section className={styles.sky}>
        <div className={"wrap section " + styles.thesis}>
          <div>
            <h1>
              More data. <em>Less repeat work.</em>
            </h1>
            <p className="lead">
              Every migration, update and correction creates another reason to check the data. Rift
              helps enterprises verify large datasets where they live and avoid repeating work
              they’ve already done.
            </p>
            <Link href="/contact/?intent=investor" className="button">
              Request a briefing <ArrowRight size={18} />
            </Link>
          </div>
          <RecheckStudy />
        </div>
      </section>
      <section className={"wrap section " + styles.focus}>
        <h2 className="heading">
          The business of <em>checking data.</em>
        </h2>
        <div>
          {opportunities.map(([title, copy, label, href]) => (
            <div key={title} data-reveal="">
              <h3>{title}</h3>
              <p className="lead">{copy}</p>
              <Link className="text-link" href={href}>
                {label} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <Closing
        title="Meet the team behind Rift."
        text="Talk with Eagle Eye about the research, private deployments and how we plan to measure value with enterprise teams."
        action="Request an investor briefing"
        href="/contact/?intent=investor"
      />
    </>
  );
}
