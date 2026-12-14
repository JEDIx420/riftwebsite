import Link from "next/link";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/developers/",
  "Developers",
  "Run a local Rift comparison with two sample payment files. Inspect the JSON report and use the exit code to guide your agent or pipeline.",
);

const command = String.raw`rift compare processor.csv bank.csv \
  --schema fees.json --key payment_id \
  --output json --non-interactive`;

export default function DevelopersPage() {
  return (
    <article className="wrap prose">
      <h1>Compare two fee reports</h1>
      <p className="lead">
        A payment processor and a bank both report $32.50 in fees. Run one command to find the two
        payments where they disagree.
      </p>
      <p>
        The Rift command-line tool is available for private evaluation. You can{" "}
        <Link href="/contact/?intent=evaluation">request access</Link> or{" "}
        <a href="/examples/fee-comparison.json">inspect the JSON result</a> without installing anything.
      </p>

      <h2>Get the sample files</h2>
      <p>
        Save{" "}
        <a href="/examples/processor.csv" download>
          processor.csv
        </a>
        ,{" "}
        <a href="/examples/bank.csv" download>
          bank.csv
        </a>{" "}
        and{" "}
        <a href="/examples/fees.json" download>
          fees.json
        </a>{" "}
        in one folder. The CSV files contain three fictional payments each. The JSON schema tells Rift to
        keep the leading zero in each payment ID and read the fees as decimals with two places.
      </p>

      <h2>Run the comparison</h2>
      <p>
        With <code>rift</code> on your path, open a terminal in that folder. Use <code>payment_id</code>{" "}
        to pair the rows even if their order changes.
      </p>
      <pre tabIndex={0}>
        <code>{command}</code>
      </pre>
      <p>
        Expect <strong>exit code 1</strong>. In the JSON report, <code>summary</code> shows one match and
        two changes. The <code>discrepancies</code> list names the affected field, <code>fee_usd</code>,
        for payments 01 and 02. The bank reports $2.50 more on the first and $2.50 less on the second.
      </p>

      <h2>Give an agent a clear next step</h2>
      <p>
        An agent can read the exit code from <code>rift compare</code> and use the JSON report to decide
        what to hand off.
      </p>
      <ul>
        <li>
          <strong>0 · Match.</strong> Continue the workflow.
        </li>
        <li>
          <strong>1 · Differences.</strong> Pause and send the payment IDs to the settlement team for
          review.
        </li>
        <li>
          <strong>2 · Error.</strong> Stop and check the input files, schema and command options.
        </li>
      </ul>
      <p>
        Try comparing <code>processor.csv</code> with itself. The same command should now return 0. For
        another example, see how Rift{" "}
        <Link href="/benchmarks/#agents">checked an AI agent’s work before handoff</Link>.
      </p>
    </article>
  );
}
