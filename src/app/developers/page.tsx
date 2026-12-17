import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Braces,
  CircleCheck,
  CircleStop,
  Download,
  FileSpreadsheet,
  GitCompareArrows,
} from "lucide-react";
import { Closing } from "@/components/Section";
import { pageMeta } from "@/content/site";
import { ManifestFile, ManifestRuns, Pipeline } from "./Manifest";
import { CopyCommand, Report, Terminal } from "./Walkthrough";
import styles from "./guide.module.css";

export const metadata = pageMeta(
  "/developers/",
  "Rift CLI guide to local and incremental reconciliation",
  "Run compare-manifest on local Parquet files, reuse verified results with a checkpoint and handle JSON and exit codes in an existing pipeline.",
);

const files = [
  {
    name: "approved.parquet",
    label: "Approved charges for Customer 4",
    icon: FileSpreadsheet,
  },
  {
    name: "staged.parquet",
    label: "The file waiting to go out",
    icon: FileSpreadsheet,
  },
  { name: "usage.json", label: "Column names and types", icon: Braces },
];

const outcomes = [
  {
    code: 0,
    icon: CircleCheck,
    name: "Match",
    text: "The compared records agree. Confirm the input list and cutoff before your job proceeds.",
  },
  {
    code: 1,
    icon: GitCompareArrows,
    name: "Differences found",
    text: "Keep the report for review. Use the affected IDs and columns to investigate, then recheck the corrected data.",
  },
  {
    code: 2,
    icon: CircleStop,
    name: "Check failed",
    text: "Read the error and verify the paths, schema and key uniqueness. Pause downstream steps on any failed or interrupted run.",
  },
];

export default function DevelopersPage() {
  return (
    <>
      <section className={styles.hero} id="manifest">
        <div className={`wrap section ${styles.split}`}>
          <div>
            <h1>
              Compare locally. <em>Reuse the work.</em>
            </h1>
            <p className="lead">
              A billing job rewrites one file. See how Rift checks the new price
              without repeating every row comparison. These three results come
              from the native Rust CLI on a small synthetic dataset.
            </p>
            <div className={styles.actions}>
              <a
                className="button"
                href="/examples/manifest/rift-manifest.zip"
                download
              >
                Download sample ZIP <Download size={17} />
              </a>
              <a className="text-link" href="#checkpoint">
                Run it locally <ArrowDown size={17} />
              </a>
            </div>
            <p className={styles.tip}>
              You’ll need a recent Rift CLI with <code>compare-manifest</code>.
              You can{" "}
              <Link
                className={styles.inline}
                href="/contact/?intent=evaluation"
              >
                request access
              </Link>{" "}
              or{" "}
              <a className={styles.inline} href="/reconciliation-lab/">
                try the browser lab
              </a>
              .
            </p>
          </div>
          <ManifestRuns />
        </div>
      </section>

      <section id="checkpoint" className={`wrap section ${styles.split}`}>
        <div>
          <h2 className="heading">
            Save a <em>checkpoint.</em>
          </h2>
          <p className="lead">
            A manifest lists the files on both sides and the key that pairs
            their rows. A checkpoint saves the results between runs.
          </p>
          <ol className={styles.instructions}>
            <li>
              Extract the ZIP into a new folder. Open a terminal there with{" "}
              <code>rift</code> on your path. Copy the{" "}
              <a className={styles.inline} href="#manifest">
                First run
              </a>{" "}
              command and run it to compare four files and create{" "}
              <code>exports.state</code>.
            </li>
            <li>
              Run it again unchanged. Rift hashes every file. Both groups match
              the checkpoint, so <code>work.reused</code> is 2.
            </li>
            <li>
              Replace <code>exports.json</code> in the command with{" "}
              <code>updated.json</code>. Keep the state path. One group needs a
              new comparison. Line 202 differs in <code>amount_cents</code>.
            </li>
          </ol>
          <Link className="text-link" href="/benchmarks/#recheck">
            See the billion-row recheck <ArrowRight size={17} />
          </Link>
        </div>
        <div>
          <ManifestFile />
          <details className={styles.contract}>
            <summary>Which files qualify for incremental checks?</summary>
            <p>
              Use immutable local Parquet files. All must share up to 64 columns
              in the same order. The key must be a unique, non-null signed Int64
              across each side. Other fields may be nullable Int64 or Float64.
              Floating-point values must match bit for bit.
            </p>
            <p>
              Files with overlapping key ranges form one group. If all ranges
              overlap, one edit can require a full comparison. Changing the key
              or <code>--max-diffs</code> also prevents reuse. Omit{" "}
              <code>--state</code> for a fresh scan.
            </p>
            <p>
              For other types or comparison rules, use{" "}
              <a className={styles.inline} href="#files">
                rift compare
              </a>
              .
            </p>
          </details>
        </div>
      </section>

      <section className="soft" id="pipeline">
        <div className={`wrap section ${styles.split}`}>
          <div>
            <h2 className="heading">
              Connect your <em>pipeline.</em>
            </h2>
            <p className="lead">
              Start the check after both snapshots finish writing. Give each
              checkpoint one writer and route the exit code through your
              scheduler.
            </p>
            <ul className={styles.outcomes}>
              {outcomes.map(({ code, icon: Icon, name, text }) => (
                <li key={code}>
                  <span>
                    <Icon size={17} /> Exit {code}
                  </span>
                  <div>
                    <strong>{name}</strong>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.detail}>
              In the manifest report, <code>result.summary</code> gives complete
              totals. With <code>--max-diffs 10</code>,{" "}
              <code>result.discrepancies</code> includes up to ten examples per
              change type. Keep reports and state in private storage.
            </p>
            <Link className="text-link" href="/security/#checkpoint">
              What the checkpoint contains <ArrowRight size={17} />
            </Link>
          </div>
          <Pipeline />
        </div>
      </section>

      <section id="files" className={`wrap section ${styles.split}`}>
        <div>
          <h2 className="heading">
            Just <em>two files?</em>
          </h2>
          <p className="lead">
            Use <code>rift compare</code> for a single pair. In this separate
            example both files total $250, but two lines now name the wrong
            customer.
          </p>
          <ul className={styles.files}>
            {files.map(({ name, label, icon: Icon }) => (
              <li key={name}>
                <a href={`/examples/usage/${name}`} download>
                  <Icon size={25} strokeWidth={1.65} />
                  <span>
                    <strong>
                      <span className="sr-only">Download </span>
                      {name}
                    </strong>{" "}
                    {label}
                  </span>
                  <Download size={19} />
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.detail}>
            Download all three files into a new folder. Run the command there.
            Expect exit code 1. Compare the approved file with itself for a
            clean result.
          </p>
          <CopyCommand />
        </div>
        <Terminal />
      </section>

      <section className="soft" id="report">
        <div className={`wrap section ${styles.split}`}>
          <div>
            <h2 className="heading">
              Read the <em>differences.</em>
            </h2>
            <p className="lead">
              The single-pair report puts <code>summary</code> and{" "}
              <code>discrepancies</code> at the top level. Inspect the two
              changed lines or copy the Python example to print their IDs.
            </p>
            <p className={styles.detail}>
              Rift pairs rows by <code>line_id</code> and compares{" "}
              <code>tenant_id</code> and <code>bill_cents</code>. With{" "}
              <code>--strict-coverage</code>, a skipped column also returns exit
              code 1.
            </p>
            <p className={styles.detail}>
              To generate the synthetic files yourself, save the{" "}
              <a
                className={styles.inline}
                href="/examples/usage/lines.json"
                download
              >
                sample rows
              </a>{" "}
              and run the{" "}
              <a
                className={styles.inline}
                href="/examples/usage/build.sql"
                download
              >
                SQL script
              </a>{" "}
              in DuckDB from the same folder.
            </p>
            <Link className="text-link" href="/benchmarks/#billion">
              Read the billion-row test <ArrowRight size={17} />
            </Link>
          </div>
          <Report />
        </div>
      </section>
      <section id="local-api" className={`wrap section ${styles.split}`}>
        <div>
          <h2 className="heading">
            Embed a <em>settlement check.</em>
          </h2>
          <p className="lead">
            With the private Desk pilot running, send two final CSV exports to
            the local API. The stateless check returns original differences,
            per-currency totals, possible swaps, a fingerprint and a verified
            conversion hypothesis when supported.
          </p>
          <a
            className={styles.inline}
            href="/examples/settlement.json"
            download
          >
            Download example request
          </a>
          <p>
            Or use the Gateway fees template in Desk with the sample{" "}
            <a className={styles.inline} href="/examples/settlement-left.csv">
              processor
            </a>{" "}
            and{" "}
            <a className={styles.inline} href="/examples/settlement-right.csv">
              ledger
            </a>{" "}
            files. Use 16 March 2026, three rows and USD 32.50 on each side.
          </p>
        </div>
        <div>
          <h3>POST /api/v1/reconcile</h3>
          <p>
            Use a private analyst credential only on your own machine. Pass a
            JSON body with the pair, mappings, business date, finality and
            independently supplied control totals. Limit each CSV to 20,000 rows
            and 3 MB.
          </p>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              padding: "20px",
              background: "#edf5ff",
              borderRadius: 12,
              lineHeight: 1.65,
              marginBlock: 16,
            }}
          >
            <code>
              {
                'curl --fail-with-body http://127.0.0.1:4387/api/v1/reconcile -H "Content-Type: application/json" -H "Authorization: Bearer $RIFT_LOCAL_TOKEN" --data-binary @settlement.json'
              }
            </code>
          </pre>
          <p>
            Expect two differences and a zero net total. A 200 response means
            the check ran. Inspect the verdict. Invalid controls return 422. The
            endpoint never writes the ledger or signs a close.
          </p>
        </div>
      </section>
      <Closing />
    </>
  );
}
