import { DeliveryReview } from "@/components/DeliveryReview";
import { Example } from "@/components/Example";
import { useCases } from "@/content/useCases";
import Link from "next/link";
import { ArrowDown, ArrowRight, Link2 } from "lucide-react";
import { Recheck } from "@/components/Recheck";
import { Closing } from "@/components/Section";
import { pageMeta, siteURL } from "@/content/site";
import { Billing, Csv, Migration } from "./Tools";
import styles from "./lab.module.css";

const path = "/reconciliation-lab/";
const title = "Reconciliation lab";
const description =
  "Try free browser simulations. Find a billing error, compare two CSV samples, test a migration and see how a one-file recheck works.";
export const metadata = pageMeta(path, title, description);
const tools = [
  {
    id: "simulate",
    name: "Billing error simulator",
    copy: "Move a few dollars between two charges. The customer still owes $250. Which lines would they dispute?",
    Demo: Billing,
  },
  {
    id: "compare",
    name: "CSV reconciliation",
    copy: "Edit the sample amounts or remove a line. The comparison uses each ID to find the same record on both sides, even when the order changes. Use invented data only.",
    Demo: Csv,
  },
  {
    id: "benchmark",
    name: "Migration benchmark",
    copy: "Each of 100 batches contains 100 records and one $4 overcharge. Choose how many batches also include a $4 undercharge. Watch the totals check miss those errors.",
    Demo: Migration,
  },
  {
    id: "incremental",
    name: "One file changed",
    copy: "Replay the billion-record test. Each square represents a group of records. Replace one file and see which groups need comparing again.",
    Demo: Recheck,
  },
];

export default function LabPage() {
  const url = new URL(path, siteURL).href;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url,
    description,
    hasPart: tools.map(({ id, name }) => ({
      "@type": "WebApplication",
      name,
      url: url + "#" + id,
      isAccessibleForFree: true,
      operatingSystem: "Web",
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <div className={styles.hero} id="top">
        <div className="wrap">
          <h1>
            Try the <em>reconciliation lab.</em>
          </h1>
          <p className="lead">
            See what a matching total can hide. These free simulations run in
            your browser. The <Link href="/benchmarks/">measured results</Link>{" "}
            come from separate runs of the Rift engine.
          </p>
          <nav aria-label="Choose a tool">
            <Link href="/#how-it-works">
              Payment review <ArrowDown size={15} />
            </Link>
            {tools.map(({ id, name }) => (
              <a key={id} href={"#" + id}>
                {name}
                <ArrowDown size={15} />
              </a>
            ))}
          </nav>
          <noscript>
            Enable JavaScript to change the examples. Downloads and instructions
            are available below.
          </noscript>
        </div>
      </div>
      {tools.map(({ id, name, copy, Demo }) => (
        <section key={id} id={id} className={"wrap section " + styles.row}>
          <div>
            <h2 className="heading">{name}</h2>
            <p className="lead">{copy}</p>
            {id === "incremental" && (
              <Link className="text-link" href="/developers/#manifest">
                Run a native example <ArrowRight size={17} />
              </Link>
            )}
            <a
              className={styles.permalink}
              href={"#" + id}
              aria-label={"Link to this tool · " + name}
            >
              <Link2 size={16} /> Link to this tool
            </a>
          </div>
          <Demo />
        </section>
      ))}
      <section className={"wrap section " + styles.row} id="delivery-review">
        <div>
          <h2 className="heading">
            Ten billing files. <em>Six need review.</em>
          </h2>
          <p className="lead">
            The totals agree in every file. Check the individual lines to see
            what the totals miss.
          </p>
        </div>
        <DeliveryReview />
      </section>
      <div className="soft">
        <Example
          cases={["payments", "billing", "data-engineering"].map(
            (slug) => useCases.find((item) => item.slug === slug)!,
          )}
        />
      </div>
      <Closing
        title="Would a fee rule fix both payments?"
        text="Try a three-source example and see which payout a proposed rule would put out of balance."
        action="Check the payout evidence" href="/solutions/payments/"
      />
    </>
  );
}
