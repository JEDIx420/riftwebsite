import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Database,
  FileCheck2,
  FolderLock,
  Plus,
} from "lucide-react";
import { email, pageMeta } from "@/content/site";
import { AgentAccess } from "./AgentAccess";
import { Shield } from "./Shield";
import styles from "./security.module.css";

export const metadata = pageMeta(
  "/security/",
  "Security and data handling",
  "See how Rift uses read-only sources, local processing and separate reports, and which controls stay with your team.",
);

const checks = [
  {
    icon: Database,
    title: "Limit access to the source",
    text: "Start with approved exports or a read-only database account. Choose which fields Rift compares. Keep permission to change a price, issue a refund or update an account in the original system.",
  },
  {
    icon: FolderLock,
    title: "Protect files and reports",
    text: "Large comparisons can use temporary files. Reports and temporary files can contain identifiers and business values. The optional scheduled worker also writes job status and history to a separate database. Apply your access, backup and retention policies to each location.",
  },
  {
    icon: FileCheck2,
    title: "Keep an approval record",
    text: "Compare a report’s fingerprint with a trusted copy to check for changes. A fingerprint alone cannot tell you who approved a correction. Record that decision in your existing review system.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className={styles.sky}>
        <div className={"wrap " + styles.split}>
          <div>
            <h1>
              Run Rift where <em>your data lives.</em>
            </h1>
            <p className="lead">
              Compare records on your own infrastructure. You control what Rift reads, where reports
              go and who can act on the results.
            </p>
            <a href="#agent-access" className="button">
              Explore AI access <ArrowDown size={18} />
            </a>
          </div>
          <Shield />
        </div>
      </section>

      <AgentAccess />

      <section className="soft">
        <div className={"wrap section " + styles.split}>
          <div>
            <h2 className="heading">
              Before your <em>first run.</em>
            </h2>
            <p className="lead">
              We’re building a local AI option that can investigate differences on your servers.
              Even with a local model, your team sets the access rules and approves changes.
            </p>
            <a
              className="text-link"
              href="https://eagleeyesystems.in/solutions/private-ai-infrastructure"
            >
              Explore Eagle Eye’s private AI infrastructure <ArrowUpRight size={18} />
            </a>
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

      <section className={"wrap " + styles.contact} data-reveal>
        <div>
          <h2>Talk to us about security.</h2>
          <p>
            To raise a concern, email <a href={"mailto:" + email}>{email}</a>. Please leave out
            credentials and customer data.
          </p>
        </div>
        <Link className="button" href="/contact/?intent=evaluation">
          Request an evaluation <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
