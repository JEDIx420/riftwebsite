import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ChevronDown } from "lucide-react";
import {
  deliveryGroups,
  differencesByCustomer as byCustomer,
  totalDifferences,
} from "@/content/deliveryStudy";
import { pageMeta } from "@/content/site";
import { Metric } from "@/components/Metric";
import { Closing } from "@/components/Section";
import { Comparison } from "./Comparison";
import { measurements } from "./results";
import styles from "./tests.module.css";

export const metadata = pageMeta(
  "/benchmarks/",
  "A billion records per dataset on a laptop",
  "Rift compared two billion synthetic billing records locally. See how it found 3,200 differences and how CPU time, memory and rechecks compared with DuckDB.",
);

// Evidence in the Rift engineering checkout. Keep the ten-pair replay separate
// from the single-pair performance trials and the two billion-row workloads.
// experiments/parquet_release/evidence/{controls.json,customer-*.json,frontier/regression/runs.json}
// experiments/billion/{README.md,measurements.json,checks.json,validation.txt} at aaa0fe8a
// experiments/billion/shuffled/measurements.json (separate pricing experiment)
// experiments/billing_migration_pilot/REPORT.md and billing_cutover_study/REPORT.md
const studies = [
  ["deliveries", "Customer files"],
  ["shuffled", "Pricing rules"],
  ["migration", "Migration"],
  ["billing", "Invoice totals"],
] as const;

const peakCount = Math.max(...byCustomer);

function DeliveryChart() {
  return (
    <figure className={styles.chart}>
      <figcaption>Discrepancies by customer</figcaption>
      <ol className={styles.bars} start={0}>
        {byCustomer.map((count, id) => (
          <li key={id} className={count === 0 ? styles.clean : undefined}>
            <span className="sr-only">Customer {id}, </span>
            <strong>{count}</strong>
            <span className="sr-only"> discrepancies</span>
            <span
              aria-hidden="true"
              className={styles.bar}
              style={{
                height: (100 * count) / peakCount + "%",
                animationDelay: id * 45 + "ms",
              }}
            />
            <span aria-hidden="true" className={styles.label}>
              {id}
            </span>
          </li>
        ))}
      </ol>
      <p>Customer ID</p>
    </figure>
  );
}

type StudyProps = {
  id: (typeof studies)[number][0] | "recheck";
  value: string;
  unit: string;
  title: string;
  result: string;
  link?: ReactNode;
  action: string;
  children: ReactNode;
};

function Study({
  id,
  value,
  unit,
  title,
  result,
  link,
  action,
  children,
}: StudyProps) {
  return (
    <section
      className={styles.study}
      id={id}
      data-metric
      aria-labelledby={id + "-title"}
    >
      <div className={styles.metric}>
        <Metric value={value} />
        <p>{unit}</p>
      </div>
      <div data-reveal>
        <h2 id={id + "-title"}>{title}</h2>
        <p className={styles.result}>{result}</p>
        {link}
        <details className={styles.details}>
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

function RetailSource() {
  return (
    <>
      Daqing Chen’s{" "}
      <a href="https://archive.ics.uci.edu/dataset/352/online+retail">
        UCI Online Retail
      </a>{" "}
      dataset (
      <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)
    </>
  );
}

export default function BenchmarksPage() {
  return (
    <>
      <div className={styles.page}>
        <header className={styles.hero} id="billion">
          <div className={"wrap " + styles.intro}>
            <div>
              <h1>
                What happens when you compare a billion records{" "}
                <em>on a laptop?</em>
              </h1>
              <p className={styles.lead}>
                We compared two synthetic billing datasets with a billion
                records each. On an Apple M4 laptop with 16 GB of memory, Rift
                found all 3,200 planted differences in 3.263 seconds.
              </p>
              <p className={styles.result}>
                When one file changes, can a team check the correction without
                tying up its servers all over again? We tested Rift against a
                DuckDB pipeline that also saves results for reuse.
              </p>
              <a href="#methodology" className={styles.action}>
                How we ran the test{" "}
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </div>
            <Comparison />
          </div>
        </header>
        <div className="wrap">
          <Study
            id="recheck"
            value="99/100"
            unit="groups reused after one file changed"
            title="One file changed. What did we have to repeat?"
            result="Rift read all 300 files to check their contents. Only one group needed another comparison, covering 10 million rows on each side. Rift returned the updated report in 303 milliseconds. The checkpointed DuckDB pipeline took 488 milliseconds."
            link={
              <a
                href="/reconciliation-lab/#incremental"
                className={styles.action}
              >
                Try a simulated recheck{" "}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            }
            action="See how the findings changed"
          >
            <table>
              <caption>Each group held 10 million records per dataset.</caption>
              <thead>
                <tr>
                  <th scope="col">Differences</th>
                  <th scope="col">First run</th>
                  <th scope="col">Recheck</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Modified</th>
                  <td>3,000</td>
                  <td>2,987</td>
                </tr>
                <tr>
                  <th scope="row">Missing</th>
                  <td>100</td>
                  <td>100</td>
                </tr>
                <tr>
                  <th scope="row">Added</th>
                  <td>100</td>
                  <td>100</td>
                </tr>
                <tr>
                  <th scope="row">Total</th>
                  <td>3,200</td>
                  <td>3,187</td>
                </tr>
              </tbody>
            </table>
            <p>
              The replacement file fixed 15 errors and introduced two. Both a
              fresh Rift comparison and an independent SQL query confirmed the
              updated result.
            </p>
          </Study>

          <Methodology />
          <section id="wide" className={styles.archive}>
            <div>
              <h2>A one-cent exception in a billion pairs</h2>
              <a
                className={styles.action}
                href="/examples/settlement-evidence.json"
                download
              >
                Download study data <ArrowRight size={16} />
              </a>
            </div>
            <div>
              <p className={styles.result}>
                Rift discovered a $1.25 fare adjustment for payment code 1 and
                checked every pair. It accounted for 553,609,812 differences.
                Both Rift and DuckDB located the same remaining cent on record
                2772222353459863122.
              </p>
              <details className={styles.details}>
                <summary>
                  Inputs, timing and memory <ChevronDown size={17} />
                </summary>
                <div className={styles.breakdown}>
                  <p>
                    Separate from the synthetic 3.26-second comparison. The
                    final eight-worker test used real trip values, synthetic IDs
                    and controlled changes over 77 monthly partitions, 14
                    integer columns and 1,848 prepared Parquet files.
                  </p>
                  <table>
                    <caption>Active verification on prepared files</caption>
                    <thead>
                      <tr>
                        <th>Measure</th>
                        <th>Rift</th>
                        <th>DuckDB</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Elapsed", "31.37 s", "39.75 s"],
                        ["CPU", "212.47 s", "285.24 s"],
                        ["Peak memory", "1,220 MiB", "1,931 MiB"],
                        ["Residuals", "1", "1"],
                      ].map(([t, x, y]) => (
                        <tr key={t}>
                          <th scope="row">{t}</th>
                          <td>{x}</td>
                          <td>{y}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p>
                    DuckDB 2.0.1 received the rule in advance. Rift proposed a
                    rule from a sample and verified the full set. Timings
                    exclude downloads and preparation. The whole run including
                    those steps, waits and both engines took 758.96 seconds. An
                    earlier Rift build used more memory than DuckDB. These
                    results apply to this partitioned numeric workload.
                  </p>
                </div>
              </details>
            </div>
          </section>
          <section id="receipts" className={styles.archive}>
            <div>
              <h2>Explaining receipt differences</h2>
              <Link className={styles.action} href="/#explanations">
                Inspect the rule and groups <ArrowRight size={16} />
              </Link>
            </div>
            <div>
              <p className={styles.result}>
                The sum of listed charges disagreed with the reported total on
                2,050,843 complete New York taxi receipts. For vendor 1,
                omitting three separately recorded fees reproduced 1,998,283 of
                these totals. The remaining 52,560 require review.
              </p>
              <details className={styles.details}>
                <summary>
                  What the study verifies <ChevronDown size={17} />
                </summary>
                <div className={styles.breakdown}>
                  <p>
                    Of ten million records, 3,965 incomplete receipts were kept
                    separate. The denominator for 97.44% is the original
                    complete discrepancies. No previously balanced receipt
                    became unequal. Independent SQL on the raw records agreed on
                    every classification. No billing decisions or time savings
                    can be inferred.
                  </p>
                  <p>
                    Source data came from the{" "}
                    <a href="https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page">
                      NYC Taxi and Limousine Commission
                    </a>
                    . The five largest open groups by absolute difference
                    contained 47,849 receipts. See all 57 in the{" "}
                    <a href="/examples/settlement-evidence.json" download>
                      aggregate evidence
                    </a>
                    .
                  </p>
                </div>
              </details>
            </div>
          </section>
          <section id="settlements" className={styles.archive}>
            <div>
              <h2>Five days of online orders</h2>
              <a
                className={styles.action}
                href="/examples/settlement-evidence.json"
                download
              >
                Daily counts and simulated trials <ArrowRight size={17} />
              </a>
            </div>
            <div>
              <p className={styles.result}>
                Rift Desk flagged 42 exceptions across 2,849 orders from five
                days of public Olist data. The comparison checked payments
                against order items and freight. This is a public-data exercise,
                with no customer endorsement.{" "}
                <a className="text-link" href="/solutions/payments/">Try a separate payout investigation →</a>
              </p>
              <details className={styles.details}>
                <summary>
                  Separate payout simulation <ChevronDown size={17} />
                </summary>
                <div className={styles.breakdown}>
                  <p>
                    Using the same receipt amounts, we simulated fees, refunds,
                    deposits and ledger entries. We ran 358 batches four ways.
                    Rift and an independent SQL calculation agreed on all 1,432
                    checks including 25 holds. The tests included offsetting
                    errors, misplaced references and missing entries. Separate
                    checks covered corrected exports, replay and recovery after
                    a forced stop.
                  </p>
                  <p>
                    Source ·{" "}
                    <a href="https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce">
                      Brazilian E-Commerce Public Dataset by Olist
                    </a>
                    . The figures measure controlled checks. We have no measured
                    customer return or analyst time savings yet.
                  </p>
                </div>
              </details>
            </div>
          </section>

          <nav className={styles.index} aria-label="Additional research">
            <span>
              Additional research{" "}
              <ArrowDownRight size={16} aria-hidden="true" />
            </span>
            {studies.map(([id, title], i) => (
              <a key={id} href={"#" + id}>
                <span aria-hidden="true">0{i + 1}</span>
                {title}
              </a>
            ))}
          </nav>

          <Study
            id="deliveries"
            value={String(totalDifferences)}
            unit="differences across 100 million usage records"
            title="Which files need a second look?"
            result="In a separate test, all ten synthetic customer files had the right row count and total charge. Rift compared 10 million rows per file with the approved records. Six files needed review, including two with charges assigned to the wrong customer. Four matched exactly."
            action="See the findings by customer"
          >
            <DeliveryChart />
            <table>
              <caption>
                Ten pairs of Parquet files, six with deliberately planted errors
              </caption>
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">What Rift found</th>
                  <th scope="col">Count</th>
                </tr>
              </thead>
              <tbody>
                {deliveryGroups.map(({ ids, change, count, customers }) => (
                  <tr key={ids}>
                    <th scope="row">{ids}</th>
                    <td>{change}</td>
                    <td>{customers.length * count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              We ran Rift once per file pair. Across three runs of the full set,
              Rift found all 800 expected differences every time. A separate SQL
              check agreed on every ID, change type and column.
            </p>
            <p>
              The ten comparisons took a combined <strong>0.804 seconds</strong>{" "}
              at the median on an Apple M4 with 16 GiB of memory. This December
              2026 replay used warm local files with integer columns and unique
              line IDs. Timing included startup and JSON output. File creation,
              review and delivery were outside the test.
            </p>
            <a href="/reconciliation-lab/#simulate">
              Try moving a charge between two lines
            </a>
          </Study>

          <Study
            id="shuffled"
            value="1B"
            unit="matched pairs checked against a pricing rule"
            title="Can one exception disprove a pricing rule?"
            result="We shuffled two synthetic exports independently, each with a billion rows. An experimental version of Rift spotted a pattern in 1,024 pairs. When the quantity was seven, the amount increased by 125. Checking every pair exposed a single exception outside the sample."
            action="See how four versions of the export differed"
          >
            <table>
              <caption>
                Each test used one billion unique IDs on each side.
              </caption>
              <thead>
                <tr>
                  <th scope="col">What we changed</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    Added 125 on all 15,625,000 qualifying rows
                  </th>
                  <td>Full match</td>
                </tr>
                <tr>
                  <th scope="row">Also subtracted 1 on an unrelated row</th>
                  <td>Partial</td>
                </tr>
                <tr>
                  <th scope="row">Left one qualifying row unchanged</th>
                  <td>Rejected</td>
                </tr>
                <tr>
                  <th scope="row">Added 126 instead of 125 on one row</th>
                  <td>Rejected</td>
                </tr>
              </tbody>
            </table>
            <p>
              In the second test, Rift explained 15,625,000 changes and singled
              out ID 999,999,944. In the last two, the proposed rule would give
              the wrong amount for ID 999,999,942. A SQL check given the rule in
              advance returned the same counts and IDs.
            </p>
            <p>
              This experiment covered one type of rule on four integer columns
              across 100 source and 125 target Parquet files. Median time was{" "}
              <strong>24.59 seconds</strong> on a 16 GiB Apple M4, with one run
              per case. A pattern in the data still needs confirmation from
              whoever approved the price change.
            </p>
          </Study>

          <Study
            id="migration"
            value="195,679"
            unit="transaction rows in a billing migration test"
            title="Would a one-penny error survive a migration?"
            result="We simulated a billing switch using three months of retail transactions. Rift caught a one-penny error in each month, along with missing credits and duplicate charges."
            action="Explore the 36 migration scenarios"
          >
            <p>
              We used September through November 2011 transactions from{" "}
              <RetailSource />. We simulated a 25p fee on eligible purchases and
              tested 12 scenarios per month.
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
                  <th scope="row">
                    Missing approval or unclear record matching
                  </th>
                  <td>9</td>
                </tr>
              </tbody>
            </table>
            <p>
              In the 27 cases ready for comparison, Rift and an independent SQL
              check identified every affected line with no extra flags. The
              other nine stopped before comparison.
            </p>
          </Study>

          <Study
            id="billing"
            value="56/56"
            unit="batches matched the expected result"
            title="What if the invoice total is right?"
            result="We added £4 to one line and took £4 off another. The total stayed the same. Rift compared each charge with the amount due under the test policy and flagged both lines."
            action="See what totals missed"
          >
            <p>
              We tested 14 scenarios across four monthly samples from{" "}
              <RetailSource />. We calculated expected charges from a test fee
              policy before running Rift.
            </p>
            <table>
              <caption>Defective batches each check missed, out of 48</caption>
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
              All eight valid batches passed. A separate SQL check using the
              same policy also caught all 48 defective batches. When both
              exports omitted the same fee, we needed an independent reference
              to spot the error.
            </p>
          </Study>

          <EarlierTests />
        </div>
      </div>
      <Closing
        title="How would Rift perform on your data?"
        text="Choose a comparison you run regularly. Measure accuracy, time and resource use against your current process on your own infrastructure."
        href="/contact/?intent=evaluation"
        action="Request an evaluation"
      />
    </>
  );
}

// Retain earlier inbound links and evidence without presenting legacy studies
// as part of the billion-row experiment.
function EarlierTests() {
  return (
    <section className={styles.archive}>
      <h2>Earlier experiments</h2>
      <div>
        <details className={styles.details} id="scale">
          <summary>
            Trip records and missing rows{" "}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            <p>
              We changed 598 amounts, changed whether 598 tips had a value,
              removed 598 trips and added 598 others in a copy of 5,972,150{" "}
              <a href="https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page">
                NYC TLC taxi records
              </a>
              . Rift found all 2,392 differences in each run.
            </p>
            <table>
              <caption>
                Comparison and report after warm-up, 10 December 2026
              </caption>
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
                    <th scope="row">{index + 1}</th>
                    <td>{duration} s</td>
                    <td>2,392 / 2,392</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              We used seven fields plus an assigned ID on an Apple M4 with 16 GB
              of memory. Times exclude data preparation.
            </p>
          </div>
        </details>
        <details className={styles.details} id="accuracy">
          <summary>
            Independent checks on three datasets{" "}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            <p>
              An independent checker confirmed all 1,461 differences per run in
              24 simulations. We changed copies of{" "}
              <a href="https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/">
                US Treasury reports
              </a>
              , <a href="https://www.ebi.ac.uk/chembl/">ChEMBL</a> research
              records and synthetic observations based on{" "}
              <a href="https://hl7.org/fhir/R4/observation-examples.html">
                HL7 FHIR examples
              </a>
              .
            </p>
          </div>
        </details>
        <details className={styles.details} id="memory">
          <summary>
            Comparing large files with limited memory{" "}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            <p>
              We compared two generated Parquet files of five million rows each,
              sorting batches on disk with a 64 MB sorting budget. Across five
              trials on an Apple M4, median comparison time was 8.80 seconds and
              median peak process memory was 99.6 MB.
            </p>
          </div>
        </details>
        <details className={styles.details} id="agents">
          <summary>
            Agent handoffs and test evidence{" "}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            <p>
              We tested five coding handoffs each with Codex and Qwen3 1.7B.
              Rift held back six edits with missing or failed checks and let
              four through. An independent checker agreed on all ten decisions.
            </p>
          </div>
        </details>
        <details className={styles.details} id="traces">
          <summary>
            Simulated message traffic{" "}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            <p>
              Rift compared 500,000 identical pairs of sent and received
              messages across 16 simulated conversations at 292,151 events per
              second. This single timed run included preparing the text and
              excluded model generation and disk writes.
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}

function Methodology() {
  return (
    <section id="methodology" className={styles.archive}>
      <div>
        <h2>Test methodology</h2>
        <Link
          className={styles.action}
          href="/insights/billion-records-on-a-laptop/"
        >
          What we learned <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div>
        <p className={styles.result}>
          This was a local test on mostly ordered numeric data with sparse
          changes and warm filesystem caches. It shows how much work Rift could
          reuse on these files. Your storage, data layout and pricing will
          determine whether that translates into savings.
        </p>
        <details className={styles.details}>
          <summary>
            Files and hardware <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            <p>
              We generated one billion records per dataset, two billion in
              total. Each record had four integer fields for ID, account,
              quantity and amount. The 64 GB of logical values compressed to
              3.43 GB across 100 source and 200 target Parquet files.
            </p>
            <p>
              Both pipelines ran locally on the same ten-core Apple M4 with 16
              GB of memory. Each could use up to ten threads and had a 256 MiB
              engine budget. We used macOS 26.5.2 and DuckDB 2.0.1 in December
              2026.
            </p>
            <p>
              Every repeat read all the compressed files. Overlapping ID ranges
              can force a full comparison after a single edit. Wider records,
              scattered changes, slower disks and remote storage can all change
              the result.
            </p>
          </div>
        </details>
        <details className={styles.details}>
          <summary>
            Timing and comparison baseline{" "}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            <p>
              A checkpoint saves the result for each group of files. We built a
              wrapper around DuckDB so both pipelines could check file contents,
              compare changed groups and save an updated report. DuckDB had the
              group boundaries and unique keys in advance. Rift determined
              overlaps and verified key uniqueness during the run.
            </p>
            <p>
              After one warm-up, we measured four rounds, alternating which
              engine ran first. We started a fresh process for each run and kept
              the filesystem cache warm. The full comparison started with an
              empty checkpoint. Each recheck used a copy of the original
              checkpoint prepared before timing.
            </p>
            <p>
              We report medians. Elapsed time includes startup and output
              capture. CPU time sums processing time across cores, including
              system work. Peak memory is the highest resident memory recorded
              for a process, including the largest child for DuckDB. We did not
              add parent and child peaks together.
            </p>
          </div>
        </details>
        <details className={styles.details}>
          <summary>
            Full results and where DuckDB did better{" "}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            {measurements.map(({ title, rows }) => (
              <table key={title}>
                <caption>{title} with checkpoints</caption>
                <thead>
                  <tr>
                    <th scope="col">Measure</th>
                    <th scope="col">Rift</th>
                    <th scope="col">DuckDB</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([name, rift, duck]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td>{rift}</td>
                      <td>{duck}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
            <p>
              Rift used 49.7% less CPU time for the full comparison against this
              checkpointed DuckDB pipeline. Standalone DuckDB SQL skipped the
              file checks and checkpoint. It finished the full query in 3.111
              seconds, 152 milliseconds ahead of Rift.
            </p>
            <p>
              The DuckDB pipeline used less memory on the recheck. When no files
              changed, timings were nearly identical at 256 ms for Rift and 257
              ms for DuckDB.
            </p>
            <p>
              If a team already knows exactly which group changed, it may need
              only a query for that group. DuckDB did that in 207 milliseconds
              and returned the 19 local findings. Both checkpointed pipelines
              returned a complete updated report.
            </p>
          </div>
        </details>
        <details className={styles.details}>
          <summary>
            How we verified the findings{" "}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <div className={styles.breakdown}>
            <p>
              We planted offsetting charges, changes to multiple fields and
              missing and extra IDs. Both pipelines found all 3,200
              discrepancies on the first comparison. In every measured round we
              checked each ID, type of change and affected column against a
              separate list of expected findings.
            </p>
            <p>
              We also removed a complete group on each side in separate tests.
              Rift reported 10 million missing or additional rows for that group
              and reused the other 99 results.
            </p>
            <p>
              Separately, all 580 automated workspace tests passed, including
              571 routine tests and nine normally skipped tests. Reruns are
              excluded from the count.
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}
