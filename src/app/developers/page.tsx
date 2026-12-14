import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  CircleCheck,
  CircleStop,
  Download,
  FileSpreadsheet,
  GitCompareArrows,
} from "lucide-react";
import { Closing } from "@/components/Section";
import { pageMeta } from "@/content/site";
import { CopyCommand, Report, Terminal } from "./Walkthrough";
import styles from "./guide.module.css";

export const metadata = pageMeta(
  "/developers/",
  "Developer guide to the Rift CLI",
  "Run a local Rift comparison with two sample payment files. Inspect the JSON report and use the exit code to guide your agent or pipeline.",
);

const files = [
  { name: "processor.csv", label: "Processor fees", icon: FileSpreadsheet },
  { name: "bank.csv", label: "Bank fees", icon: FileSpreadsheet },
  { name: "fees.json", label: "Comparison schema", icon: Braces },
];

// Read the fixed two-column fixtures at build time so the preview matches the downloads.
function fees(filename: string) {
  const csv = readFileSync(join(process.cwd(), "public", "examples", filename), "utf8");
  return csv
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [id, amount] = line.split(",");
      return { id, cents: Number(amount.replace(".", "")) };
    });
}

const processor = fees("processor.csv");
const bank = new Map(fees("bank.csv").map(({ id, cents }) => [id, cents]));
const payments = processor.map(({ id, cents }) => ({ id, processor: cents, bank: bank.get(id)! }));
const outcomes = [
  {
    code: 0,
    icon: CircleCheck,
    name: "Continue",
    text: "Every fee matches. The next task can start.",
  },
  {
    code: 1,
    icon: GitCompareArrows,
    name: "Route for review",
    text: "Send the payment IDs and changed fields to the settlement team. Hold approval until they check the fees.",
  },
  {
    code: 2,
    icon: CircleStop,
    name: "Stop the run",
    text: "Read the error message. Check the file paths, column types and payment IDs before retrying.",
  },
];

export default function DevelopersPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap section ${styles.split}`}>
          <div>
            <h1>
              Compare two files <em>in one command.</em>
            </h1>
            <p className="lead">
              The bank and the payment processor each report $32.50 in fees. Match the payments by
              ID with the Rift CLI to find the two differences that cancel each other out.
            </p>
            <div className={styles.actions}>
              <a className="button" href="#files">
                Run it locally <ArrowDown size={17} />
              </a>
              <a className="text-link" href="/examples/fee-comparison.json">
                Open JSON report <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <Terminal payments={payments} />
        </div>
      </section>

      <section id="files" className={`wrap section ${styles.split}`}>
        <div>
          <h2 className="heading">
            Run it <em>locally.</em>
          </h2>
          <p className="lead">
            Save all three files in one folder. The sample uses fictional payments. If you need the
            CLI,{" "}
            <Link className={styles.inline} href="/contact/?intent=evaluation">
              request access
            </Link>{" "}
            to the private evaluation.
          </p>
          <p className={styles.detail}>
            Open a terminal in that folder with <code>rift</code> on your path. Paste the comparison
            command and press Enter. Expect exit code <strong>1</strong> for these files.
          </p>
          <CopyCommand />
        </div>
        <div>
          <ul className={styles.files}>
            {files.map(({ name, label, icon: Icon }) => (
              <li key={name}>
                <a href={`/examples/${name}`} download>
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
          <p className={styles.tip}>
            <strong>Why a schema?</strong> A text key keeps the zero in <code>01</code>. A two-place
            decimal keeps fees exact to the cent. Rift pairs rows by <code>payment_id</code> even
            when their order changes.
          </p>
        </div>
      </section>

      <section className="soft" id="report">
        <div className={`wrap section ${styles.split}`}>
          <div>
            <h2 className="heading">
              Give your AI agent <em>a next step.</em>
            </h2>
            <p className="lead">
              Let the exit code decide what happens next. For this comparison, an agent can read the
              JSON report and draft a review request for payments 01 and 02.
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
            <Link className="text-link" href="/benchmarks/#agents">
              See how Rift checked an AI handoff <ArrowRight size={17} />
            </Link>
          </div>
          <Report />
        </div>
      </section>
      <Closing
        title="Try Rift in your pipeline."
        text="Tell us which two systems you want to compare and what your team needs to verify before a handoff."
        href="/contact/?intent=evaluation"
        action="Request a technical evaluation"
      />
    </>
  );
}
