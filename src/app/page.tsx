import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CircleCheck, Database, Workflow, Play, Bot } from "lucide-react";
import { useCases } from "@/content/useCases";
import { pageMeta, siteURL } from "@/content/site";
import { Example } from "@/components/Example";
import { Valley } from "@/components/Valley";
import { EarlyAccess } from "@/components/EarlyAccess";
import { CloudBill } from "@/components/CloudBill";
import { caseIcons } from "@/components/NavigationLinks";
import styles from "./home.module.css";

const description =
  "Explore autonomous reconciliation with local AI. See how Rift checks agent-led migrations, bank settlements, cloud bills and access permissions.";
export const metadata = pageMeta("/", "Rift — Agentic reconciliation with local AI", description);

const figures = [
  { icon: Database, value: "5.97M", caption: "Records compared", study: "scale" },
  { icon: Bot, value: "1M", caption: "Simulated agent events", study: "traces" },
  { icon: Workflow, value: "195,679", caption: "Transactions in a migration test", study: "migration" },
  { icon: CircleCheck, value: "56/56", caption: "Billing tests passed", study: "billing" },
];

const areas = [
  { name: "Finance & banking", cases: ["banking", "payments", "enterprise", "billing"] },
  { name: "AI, cloud & cybersecurity", cases: ["agent-migrations", "agents", "cloud", "cybersecurity"] },
  { name: "Data operations", cases: ["data-engineering", "healthcare", "research"] },
];
const bySlug = (slug: string) => useCases.find((item) => item.slug === slug)!;
const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Rift",
  url: siteURL.href,
  description,
  applicationCategory: "BusinessApplication",
  image: new URL("/images/rift-valley-clear.webp", siteURL).href,
  publisher: {
    "@type": "Organization",
    name: "Eagle Eye Systems",
    legalName: "Eagle Eye Research and Deployment Labs Private Limited",
    url: "https://eagleeyesystems.in/",
  },
  featureList: [
    "Record comparison",
    "Agent handoff verification",
    "Data migration checks",
    "Testing explanations for differences",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <section className={styles.hero}>
        <div className={styles.art} aria-hidden="true">
          <Image src="/images/rift-valley-clear.webp" alt="" preload fill />
        </div>
        <div className={"wrap " + styles.copy}>
          <h1>
            Find what
            <br />
            <em>doesn’t add up.</em>
          </h1>
          <p>
            Rift compares millions of records across systems. Let a local AI agent investigate the
            differences for you.
          </p>
          <div className={styles.actions}>
            <a className="button" href="#early-access">
              Join the waitlist <ArrowRight size={18} />
            </a>
            <a className="button secondary" href="#how-it-works">
              <Play fill="currentColor" size={15} /> See how it works
            </a>
          </div>
        </div>
        <Valley />
      </section>
      <section className={styles.proof} aria-label="Rift test results">
        <div className={"wrap " + styles.stats}>
          {figures.map(({ icon: Icon, value, caption, study }) => (
            <Link href={"/benchmarks/#" + study} key={study}>
              <strong>
                <Icon strokeWidth={1.65} />
                {value}
              </strong>
              <span>{caption}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={"wrap section " + styles.agentWrap} id="how-it-works">
        <div>
          <h2 className="heading">
            An AI investigator <em>on your servers.</em>
          </h2>
          <p className="lead">
            We’re bundling Rift with a local AI model sized for your hardware, from{" "}
            <strong>1 to 10 billion parameters.</strong>
          </p>
          <p className="lead">
            Ask why a bill changed or whether a migration worked. The agent investigates on its own. Rift
            checks each explanation against the records and shows your team what still needs a decision.
          </p>
          <Link className="text-link" href="/product/#agents">
            Explore agentic reconciliation <ArrowRight size={18} />
          </Link>
        </div>
        <CloudBill />
      </section>
      <div className="soft">
        <Example cases={["agent-migrations", "payments", "agents"].map(bySlug)} />
      </div>
      <section className={"wrap section " + styles.directory}>
        <h2 className="heading">
          One engine. <em>Across your enterprise.</em>
        </h2>
        <div className={styles.areas}>
          {areas.map((area) => (
            <div key={area.name}>
              <h3>{area.name}</h3>
              {area.cases.map(bySlug).map(({ slug, title }) => {
                const Icon = caseIcons[slug];
                return (
                  <Link href={"/solutions/" + slug + "/"} key={slug}>
                    <Icon size={20} strokeWidth={1.65} />
                    {title}
                    <ArrowUpRight size={17} />
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
        <Link className="text-link" href="/solutions/">
          Explore all {useCases.length} use cases <ArrowRight size={18} />
        </Link>
      </section>
      <EarlyAccess />
    </>
  );
}
