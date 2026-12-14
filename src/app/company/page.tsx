import Link from "next/link";
import { ArrowRight, ArrowUpRight, Banknote, SquareCheckBig, Database } from "lucide-react";
import { pageMeta } from "@/content/site";
import { Metric } from "@/components/Metric";
import styles from "./company.module.css";

export const metadata = pageMeta(
  "/company/",
  "About Eagle Eye",
  "Meet the team building Rift and learn how we test reconciliation for people and AI agents.",
);

const studies = [
  {
    id: "billing",
    icon: Banknote,
    value: "56/56",
    title: "Billing decisions",
    body: "We moved a charge from one line to another. The totals still balanced. Rift flagged both changes.",
  },
  {
    id: "agents",
    icon: SquareCheckBig,
    value: "10/10",
    title: "Agent handoffs",
    body: "Two AI agents faced the same five scenarios. Rift caught the cases where the tests passed on an earlier version of the code.",
  },
  {
    id: "scale",
    icon: Database,
    value: "5.97M",
    title: "Records compared",
    body: "We changed, added and removed records in a public dataset. Rift found all 2,392 differences on each of three runs.",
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
            We’re building Rift for the people who sign off on an audit, a migration or an AI
            handoff. They all have the same question. Did the right information make it to the other
            side?
          </p>
          <Link href="/contact/?intent=general" className="button">
            Talk to us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className={"wrap section " + styles.story}>
        <div>
          <h2 className="heading">
            We start with the <em>hard cases.</em>
          </h2>
          <p className="lead">
            A finance team can balance every invoice and still lose a credit. An AI agent can pass a
            test and then change the code. How would you spot either mistake in a summary?
          </p>
          <p className="lead">
            At Eagle Eye, we put those mistakes into test data on purpose. We know what changed
            before Rift runs, so we can check its work down to the individual record.
          </p>
          <Link href="/benchmarks/" className="text-link">
            Read all seven studies <ArrowRight size={17} />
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
              Eagle Eye Research and Deployment Labs Private Limited is based in India. We build
              private AI systems and help teams run them on their own infrastructure.
            </p>
          </div>
          <div className={styles.links}>
            <a href="https://eagleeyesystems.in/rift">
              Try the inventory demo <ArrowUpRight size={17} />
            </a>
            <a href="https://eagleeyesystems.in/solutions/private-ai-infrastructure">
              Private AI infrastructure <ArrowUpRight size={17} />
            </a>
            <a href="https://eagleeyesystems.in/">
              Visit Eagle Eye Systems <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
