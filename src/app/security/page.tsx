import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Database,
  FileCheck2,
  FolderLock,
  Plus,
  Unplug,
} from "lucide-react";
import { email, pageMeta } from "@/content/site";
import { ReportAccess } from "./ReportAccess";
import { Shield } from "./Shield";
import styles from "./security.module.css";

export const metadata = pageMeta(
  "/security/",
  "Local data processing and security",
  "Run reconciliation on your own infrastructure. See what Rift reads, what reports and checkpoints retain, and which integrations your team controls.",
);

const checks = [
  {
    icon: Database,
    title: "What does a checkpoint hold?",
    text: "Rift stores file fingerprints, column names and types, row counts and key ranges. It also saves comparison totals and can keep examples of affected keys and fields for each group. Treat it as sensitive even if you limit the examples.",
  },
  {
    icon: FileCheck2,
    title: "What gets checked again?",
    text: "Rift reads every listed file and checks its contents against the saved fingerprints. It reuses results for unchanged groups and compares affected groups again. Overlapping ranges can make one change trigger a full comparison.",
  },
  {
    icon: FolderLock,
    title: "How should we protect the files?",
    text: "Restrict access to snapshots, reports, logs, temporary files and backups. Give each checkpoint a single writer. Its checksum can detect accidental damage but cannot prove who created it. If you lose trust in the checkpoint, rerun with a new state path.",
  },
  {
    icon: Unplug,
    title: "Which connections are optional?",
    text: "Local file checks need no database connection, hosted service or AI model. You can add a PostgreSQL reader, scheduler or internal review portal separately. Configure permissions for each connection and review what your own logs or alerts send elsewhere.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className={styles.sky}>
        <div className={"wrap " + styles.split}>
          <div>
            <h1>
              Check data <em>where it lives.</em>
            </h1>
            <p className="lead">
              Run Rift on a machine your organization controls. Compare billing records,
              transactions or migration snapshots locally, without uploading a second copy to a
              reconciliation service.
            </p>
            <a href="#report-access" className="button">
              See what stays local <ArrowDown size={18} />
            </a>
          </div>
          <Shield />
        </div>
      </section>

      <section className={"wrap section " + styles.split} id="model-access">
        <div>
          <h2 className="heading">What leaves our network <em>when we ask AI about a payment?</em></h2>
          <p className="lead">
            You can reconcile files and review evidence without sending records
            to a model. In the private evaluation, the assistant can check
            supported questions against the current run. A reviewer still
            decides whether to sign.
          </p>
          <p className="lead">
            The website’s payout example uses invented records. Your browser
            checks the example without contacting an AI service.
          </p>
          <Link href="/agentic-reconciliation/" className="text-link">See how PGDS checks an explanation <ArrowRight size={16} /></Link>
        </div>
        <div className={styles.checks}>
          <details open>
            <summary>Cloud AI · private preview <Plus size={20} /></summary>
            <p>Cloud access is off by default. In the preview, an authorised operator
              confirms each question before sending it to OpenAI. The model can
              select read-only checks. Rift runs them on your infrastructure and
              saves the question, selected checks and findings in the audit journal.</p>
          </details>
          <details>
            <summary>Which fields reach the provider? <Plus size={20} /></summary>
            <p>Rift sends your question and a fixed menu of checks. You can also opt
              to share PGDS rule categories and verdicts, such as a fee rule
              that breaks a ledger match. Rift leaves raw rows, amounts, payment IDs
              and case notes out of that menu. Anything you type in the question
              goes to the provider, so leave sensitive details out.</p>
          </details>
          <details>
            <summary>Who controls access and retention? <Plus size={20} /></summary>
            <p>Agree who may ask questions, inspect answers and export evidence.
              Confirm how the provider handles training, access logs, retention
              and deletion for prompts and responses. Keep the connection disabled
              until those terms are approved. Revoke access to stop new requests.</p>
          </details>
          <details>
            <summary>Can an assistant sign or post? <Plus size={20} /></summary>
            <p>The assistant can request evidence checks. It cannot edit a payment,
              sign a settlement or post a journal entry. A separate reviewer signs
              the verified version. A replacement file requires a fresh review.</p>
          </details>
        </div>
      </section>
      <ReportAccess />

      <section className="soft" id="checkpoint">
        <div className={"wrap section " + styles.split}>
          <div>
            <h2 className="heading">
              What stays <em>between runs?</em>
            </h2>
            <p className="lead">
              When you enable incremental checks, Rift writes a checkpoint to a path you choose.
              This local file lets the next run reuse verified results without keeping another copy
              of every row.
            </p>
            <p className="lead">
              You can skip the checkpoint and compare from scratch. Your team controls access,
              retention and deletion.
            </p>
            <Link className="text-link" href="/developers/#checkpoint">
              Try the checkpoint workflow <ArrowRight size={18} />
            </Link>
          </div>
          <div className={styles.checks} data-reveal>
            {checks.map(({ icon: Icon, title, text }, index) => (
              <details key={title} open={index === 0}>
                <summary>
                  <Icon size={22} strokeWidth={1.65} />
                  {title}
                  <Plus size={20} />
                </summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.optional}>
        <details>
          <summary className="wrap">
            Explore optional AI access <Plus size={20} />
          </summary>
          <ReportAccess agent />
        </details>
      </div>
      <section className={"wrap " + styles.contact} data-reveal>
        <div>
          <h2>Talk to us about security.</h2>
          <p>
            To raise a concern, email <a href={"mailto:" + email}>{email}</a>. Please leave out
            credentials and customer data.
          </p>
        </div>
        <Link className="button" href="/contact/?intent=evaluation">
          Discuss a private deployment <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
