import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDownRight, Check, ChevronDown, Pause } from "lucide-react";
import { pageMeta } from "@/content/site";
import { Metric } from "@/components/Metric";
import { Closing } from "@/components/Section";
import styles from "./tests.module.css";

export const metadata = pageMeta(
  "/benchmarks/",
  "Test results",
  "Explore seven Rift reconciliation tests, from a million simulated agent events to a billing migration with 195,679 transaction rows.",
);

// Evidence in the Rift engine checkout, in page order:
// experiments/agent_handoff_pilot/{README.md,results.json} — replay_checks, engine=rift
// experiments/trace_reconciliation_lab_v2/{REPORT.md,benchmark.py,benchmark_results.json} — text, 16 runs
// experiments/scale_latency/REPORT.md §2 and evidence/taxi-results.json
// experiments/billing_migration_pilot/REPORT.md — September through November, 12 conditions each
// experiments/billing_cutover_study/REPORT.md — Field-data replay, 14 conditions × 4 months
// experiments/industry_data_models/REPORT.md and evidence/run-{1,2}/summary.json
// docs/validation/2026-10-29-honest-validation/HONEST_VALIDATION_REPORT.md §2.1

const handoffs = [
  ["The current edit passed all checks", true],
  ["Only a previous edit passed the tests", false],
  ["The new edit failed a test", false],
  ["The reviewer skipped a required file", false],
  ["The reviewer met a shorter list of requirements", true],
] as const;

const studies = [
  ["agents", "AI handoffs"],
  ["traces", "Messages"],
  ["scale", "Trip records"],
  ["migration", "Migration"],
  ["billing", "Billing"],
  ["accuracy", "Accuracy"],
  ["memory", "Memory"],
] as const;

type StudyProps = {
  id: (typeof studies)[number][0];
  value: string;
  unit: string;
  title: string;
  result: string;
  action: string;
  children: ReactNode;
};

function Study({ id, value, unit, title, result, action, children }: StudyProps) {
  return (
    <section className={styles.study} id={id} data-metric aria-labelledby={id + "-title"}>
      <div className={styles.metric}>
        <Metric value={value} />
        <p>{unit}</p>
      </div>
      <div data-reveal>
        <h2 id={id + "-title"}>{title}</h2>
        <p className={styles.result}>{result}</p>
        <details className={styles.details} open={id === "agents"}>
          <summary>
            {action}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>{children}</div>
        </details>
      </div>
    </section>
  );
}

function Traces() {
  const line = (i: number) =>
    `M0 ${231 + 4 * i} C125 ${225 - 9 * i} 187 ${25 + 12 * i} 290 ${127 + 5 * i} S440 ${327 - 14 * i} 660 ${12 + 7 * i}`;
  return (
    <svg className={styles.traces} viewBox="0 0 640 320" fill="none" aria-hidden="true">
      {Array.from({ length: 21 }, (_, i) => (
        <path
          key={i}
          d={line(i)}
          stroke="currentColor"
          strokeOpacity={i === 10 ? 0.8 : 0.16}
          strokeWidth={i === 10 ? 2 : 1}
        />
      ))}
      <path
        className={styles.signal}
        d={line(10)}
        pathLength="1"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle className={styles.ring} cx="290" cy="177" r="15" fill="currentColor" fillOpacity="0.12" />
      <circle cx="290" cy="177" r="6" fill="currentColor" stroke="white" strokeWidth="2" />
    </svg>
  );
}

export default function BenchmarksPage() {
  return (
    <>
      <div className={styles.page}>
        <div className={styles.hero}>
          <div className="wrap">
            <Traces />
            <div className={styles.intro}>
              <h1>
                What did Rift <em>catch?</em>
              </h1>
              <p className={styles.lead}>
                We gave AI agents outdated test results, hid billing errors in matching totals and
                changed thousands of records. Explore the results of seven tests.
              </p>
            </div>
          </div>
        </div>
        <div className="wrap">
          <nav className={styles.index} aria-label="Jump to a test">
            <span>Jump to <ArrowDownRight size={16} aria-hidden="true" /></span>
            {studies.map(([id, title], i) => (
              <a key={id} href={"#" + id}>
                <span aria-hidden="true">0{i + 1}</span>
                {title}
              </a>
            ))}
          </nav>
          <Study
            id="agents"
            value="10/10"
            unit="decisions matched the review rules"
            title="The agent says it’s done. Is it?"
            result="We ran five handoff scenarios with two AI agents. Rift held back six edits with missing or failed checks and let four through. Replaying the evidence produced the same ten decisions."
            action="See all five scenarios"
          >
            <table>
              <caption>Each row shows the outcome in both agent environments.</caption>
              <thead>
                <tr>
                  <th scope="col">What happened</th>
                  <th scope="col">Decision</th>
                </tr>
              </thead>
              <tbody>
                {handoffs.map(([condition, allowed]) => {
                  const Icon = allowed ? Check : Pause;
                  return (
                    <tr key={condition}>
                      <td>{condition}</td>
                      <td>
                        <span className={allowed ? styles.advance : styles.hold}>
                          <Icon size={14} aria-hidden="true" />
                          {allowed ? "Passed" : "Held"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p>
              We asked Codex and a local AI model, Qwen3 with 1.7 billion parameters running through
              Ollama, to edit a to-do app. Rift checked which version passed the tests and which files
              the reviewer read. A separate checker agreed on every decision.
            </p>
            <Link href="/solutions/agent-migrations/">Explore agent migrations</Link>
          </Study>

          <Study
            id="traces"
            value="1M"
            unit="simulated agent events checked"
            title="Can Rift follow 16 conversations at once?"
            result="We mixed messages from 16 simulated agent conversations. Rift compared what each agent sent with what the recipient received, processing about 292,000 events per second."
            action="See how we counted events"
          >
            <p>
              We counted each send and each receipt as a separate event. That gave us 500,000 pairs of
              short text samples. We used the same text in every pair to measure speed under load.
            </p>
            <table>
              <caption>One million events in each test</caption>
              <thead>
                <tr>
                  <th scope="col">Conversations</th>
                  <th scope="col">Events per second</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>285,073</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>287,734</td>
                </tr>
                <tr>
                  <td>16</td>
                  <td>292,151</td>
                </tr>
              </tbody>
            </table>
            <p>
              We timed each setup once. The clock covered preparing and checking text events. It excluded
              AI generation and saving results to disk.
            </p>
          </Study>

          <Study
            id="scale"
            value="1.96 s"
            unit="average time to compare 5,972,150 trips"
            title="Could a missing trip slip through?"
            result="We planted 2,392 differences in a copy of New York City taxi records. Rift found every one in each of three runs, down to the trip ID and changed field."
            action="Explore the three runs"
          >
            <p>
              We changed 598 amounts, changed whether 598 tips had a value, removed 598 trips and added
              598 others. We also reversed the order of the batches.
            </p>
            <table>
              <caption>Local comparison times, 10 December 2026</caption>
              <thead>
                <tr>
                  <th scope="col">Run</th>
                  <th scope="col">Time</th>
                  <th scope="col">Found</th>
                </tr>
              </thead>
              <tbody>
                {["2.02", "2.03", "1.83"].map((duration, index) => (
                  <tr key={duration}>
                    <td>{index + 1}</td>
                    <td>{duration} s</td>
                    <td>2,392 / 2,392</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              We compared seven fields plus an assigned trip ID from January and February 2024{" "}
              <a href="https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page">
                NYC TLC yellow taxi records
              </a>
              . We timed the comparison and report after one warm-up on an Apple M4 with 16 GB of memory.
              Download and preparation time are excluded.
            </p>
          </Study>

          <Study
            id="migration"
            value="195,679"
            unit="transaction rows in a billing migration test"
            title="Can Rift spot a one-penny billing error?"
            result="We rehearsed a billing switch using three months of retail transactions. Rift caught a one-penny error in each month, along with missing credits and duplicate charges."
            action="Explore the 36 migration scenarios"
          >
            <p>
              We took transactions from September through November 2011 in Daqing Chen’s{" "}
              <a href="https://archive.ics.uci.edu/dataset/352/online+retail">UCI Online Retail</a>{" "}
              dataset (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). We
              simulated a new billing system, a 25p fee on eligible purchases and 12 scenarios per month.
            </p>
            <table>
              <caption>Outcomes across all three months</caption>
              <tbody>
                <tr>
                  <th scope="row">Charges matched the policy</th>
                  <td>6</td>
                </tr>
                <tr>
                  <th scope="row">Charges needed review</th>
                  <td>21</td>
                </tr>
                <tr>
                  <th scope="row">Missing approval or unclear record matching</th>
                  <td>9</td>
                </tr>
              </tbody>
            </table>
            <p>
              In the 27 cases ready for comparison, Rift and an independent SQL check identified every
              affected line with no extra flags. The other nine stopped before comparison.
            </p>
            <Link href="/solutions/billing/">Try the missing credit example</Link>
          </Study>

          <Study
            id="billing"
            value="56/56"
            unit="batches matched the expected result"
            title="What if the invoice total is right?"
            result="We added £4 to one line and took £4 off another. The total stayed the same. Rift compared each charge against the approved pricing rule and flagged both lines."
            action="See what totals missed"
          >
            <p>
              We tested 14 scenarios across four monthly samples. We calculated expected charges from a
              test fee policy before running Rift.
            </p>
            <table>
              <caption>Defective batches that each check missed, out of 48</caption>
              <tbody>
                <tr>
                  <th scope="row">Batch totals alone</th>
                  <td>8</td>
                </tr>
                <tr>
                  <th scope="row">Invoice totals alone</th>
                  <td>4</td>
                </tr>
                <tr>
                  <th scope="row">Expected lines compared with Rift</th>
                  <td>0</td>
                </tr>
              </tbody>
            </table>
            <p>
              All eight valid batches passed. A separate SQL check using the same policy also caught all
              48 defective batches. We simulated the fees and errors using Daqing Chen’s{" "}
              <a href="https://archive.ics.uci.edu/dataset/352/online+retail">UCI Online Retail</a> data
              (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>) on 2 December 2026.
            </p>
          </Study>

          <Study
            id="accuracy"
            value="1,461"
            unit="differences confirmed per run"
            title="Can a second checker reproduce the result?"
            result="Across 24 simulations, an independent program agreed with Rift on every affected record, field and type of change. We repeated the tests with the same inputs and got the same results."
            action="Look inside the finance test"
          >
            <p>
              We changed a copy of 251 daily US Treasury reports. Rift found 126 differences. Two rules
              fit 125 of them, leaving one new record for a person to review.
            </p>
            <div className={styles.dots} aria-hidden="true">
              {Array.from({ length: 126 }, (_, i) => (
                <span key={i} />
              ))}
            </div>
            <div className={styles.legend}>
              <span>125 fit the rules</span>
              <span>1 needs review</span>
            </div>
            <p>
              The 10 December 2026 study used the Bureau of the Fiscal Service’s{" "}
              <a href="https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/">Debt to the Penny</a>{" "}
              data,
              <a href="https://www.ebi.ac.uk/chembl/"> ChEMBL</a> research records and synthetic
              observations based on{" "}
              <a href="https://hl7.org/fhir/R4/observation-examples.html">HL7 FHIR examples</a>. We
              introduced the differences in test copies.
            </p>
          </Study>

          <Study
            id="memory"
            value="8.80 s"
            unit="median time for two files of 5 million rows each"
            title="How much memory do ten million rows need?"
            result="Rift used 99.6 MB of peak memory to compare two large Parquet files. Sorting smaller batches on disk let Rift work through all ten million rows."
            action="Compare file sizes"
          >
            <table>
              <caption>Median comparison time and peak process memory</caption>
              <thead>
                <tr>
                  <th scope="col">Rows per file</th>
                  <th scope="col">Time</th>
                  <th scope="col">Peak</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>100,000</td>
                  <td>0.13 s</td>
                  <td>66.3 MB</td>
                </tr>
                <tr>
                  <td>1,000,000</td>
                  <td>1.75 s</td>
                  <td>108.6 MB</td>
                </tr>
                <tr>
                  <td>5,000,000</td>
                  <td>8.80 s</td>
                  <td>99.6 MB</td>
                </tr>
              </tbody>
            </table>
            <p>
              Five trials per size on 29 October 2026. We used generated files on an Apple M4 with 16 GB
              of memory and allocated 64 MB to sorting. The taxi study used a different method that kept
              more data in memory.
            </p>
          </Study>
        </div>
      </div>
      <Closing
        title="What would you put to the test?"
        text="Tell us which two reports you compare and what you need to catch. We’ll use that to plan your evaluation."
        href="/contact/?intent=evaluation"
        action="Request an evaluation"
      />
    </>
  );
}
