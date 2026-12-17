import Link from "next/link";
import { ArrowRight, ArrowUpRight, Banknote, Files, Database } from "lucide-react";
import { pageMeta } from "@/content/site";
import { Metric } from "@/components/Metric";
import styles from "./company.module.css";

export const metadata = pageMeta(
  "/company/",
  "About Eagle Eye",
  "Meet the engineering and research team behind Rift. See how Eagle Eye tests large-scale data reconciliation on everyday hardware.",
);

const studies = [
  {
    id: "billion",
    icon: Database,
    value: "1 billion",
    title: "Records per dataset",
    body: "On a laptop, Rift identified all 3,200 differences we placed in two synthetic datasets.",
  },
  {
    id: "billing",
    icon: Banknote,
    value: "£0",
    title: "Change in the invoice total",
    body: "In a billing rehearsal, we added £4 to one line and took £4 off another. Rift flagged both lines on the same invoice.",
  },
  {
    id: "recheck",
    icon: Files,
    value: "99/100",
    title: "Groups reused",
    body: "After we replaced one file, Rift reused 99 verified results. A new full comparison confirmed every finding.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <section className="vista">
        <div className="wrap">
          <h1>
            Built at <em>Eagle Eye.</em>
          </h1>
          <p className="lead">
            We’re an engineering and research team building more efficient data infrastructure. We
            built Rift to help companies verify large datasets on hardware they already control.
          </p>
          <Link href="/contact/?intent=evaluation" className="button">
            Request a pilot <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className={"wrap section " + styles.story}>
        <div>
          <h2 className="heading">
            How do we <em>test the answers?</em>
          </h2>
          <p className="lead">
            Finance needs to trust the new ledger. Engineering wants to know how much work
            tomorrow’s correction will take. Both questions shape the way we test Rift.
          </p>
          <p className="lead">
            We plant errors, record them independently and check the answers record by record. We
            also measure processing time and memory, and publish where another approach worked
            better.
          </p>
          <Link href="/benchmarks/" className="text-link">
            Explore the test results <ArrowRight size={17} />
          </Link>
        </div>
        <div>
          {studies.map(({ id, icon: Icon, value, title, body }) => (
            <Link
              className={styles.study}
              data-metric=""
              data-reveal=""
              key={id}
              href={"/benchmarks/#" + id}
            >
              <div>
                <Icon size={20} />
                <h3>{title}</h3>
                <ArrowUpRight size={18} />
              </div>
              <strong>
                <Metric value={value} />
              </strong>
              <p>{body}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className={"soft " + styles.about}>
        <div className="wrap section">
          <div>
            <h2 className="heading">
              The team <em>behind Rift.</em>
            </h2>
            <p className="lead">
              Eagle Eye Research and Deployment Labs Private Limited is based in India. Our work
              spans data infrastructure, automation and applied research. We’re exploring how to
              explain unexpected changes while keeping the evidence inside a company’s own systems.
            </p>
          </div>
          <div className={styles.links}>
            <a href="/reconciliation-lab/">
              Try the billing example <ArrowRight size={17} />
            </a>
            <Link href="/contact/?intent=general">
              Talk to the team <ArrowRight size={17} />
            </Link>
            <a href="https://eagleeyesystems.in/">
              Visit Eagle Eye Systems <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
