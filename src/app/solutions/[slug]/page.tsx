import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ComparisonHero } from "../ComparisonHero";
import { briefs } from "./briefs";
import { Payments } from "./Payments";
import { RecordReview } from "./RecordReview";
import styles from "./case.module.css";
import { CloudBill } from "@/components/CloudBill";
import { Closing } from "@/components/Section";
import { pageMeta } from "@/content/site";
import { useCases } from "@/content/useCases";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return useCases.map(({ slug }) => ({ slug }));
}

async function lookup({ params }: Props) {
  const { slug } = await params;
  const item = useCases.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return item;
}

export async function generateMetadata(props: Props) {
  const item = await lookup(props);
  return pageMeta("/solutions/" + item.slug + "/", item.slug === "payments" ? "Payout reconciliation across processor, bank and ledger" : item.title, item.summary);
}

export default async function UseCasePage(props: Props) {
  const item = await lookup(props);
  if (item.slug === "payments") return <Payments />;
  const brief = briefs[item.slug];

  return (
    <>
      <ComparisonHero item={item}>
        <h1>
          {item.headline.endsWith(brief.emphasis) ? (
            <>
              {item.headline.slice(0, -brief.emphasis.length)}
              <em>{brief.emphasis}</em>
            </>
          ) : (
            item.headline
          )}
        </h1>
        <p className="lead">{item.scenario}</p>
        <Link href="/solutions/" className={"text-link " + styles.back}>
          <ArrowLeft size={17} /> All solutions
        </Link>
      </ComparisonHero>

      <section className={"wrap section " + styles.workflow}>
        <div className={styles.method}>
          <h2 className="heading">
            How the <em>check works.</em>
          </h2>
          <ol>
            {item.steps.map(({ title, body }, i) => (
              <li key={title} data-reveal>
                <span aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.evidence} data-reveal>
          <RecordReview rows={item.rows} />
          <p>{item.finding}</p>
          <p>{item.nextStep}</p>
        </div>
      </section>

      <section className="soft">
        <div className={"wrap section " + styles.outcome}>
          <div>
            <h2 className="heading">
              What your team <em>receives.</em>
            </h2>
            <p className="lead">{brief.outcome}</p>
            <a href={brief.href} className="text-link">
              {brief.action} <ArrowRight size={17} />
            </a>
          </div>
          <div className={styles.local} data-reveal>
            <h3>Why run it locally?</h3>
            <p>{brief.local}</p>
          </div>
        </div>
      </section>
      {item.slug === "cloud" && (
        <section className={"wrap section " + styles.outcome}>
          <div className={styles.method}>
            <h2 className="heading">
              What is the <em>discount worth?</em>
            </h2>
            <p className="lead">
              Change the agreed rate for the $30,000 storage charge. See how much Finance would need
              to dispute if the provider billed the full list price.
            </p>
          </div>
          <CloudBill />
        </section>
      )}
      <Closing
        title="What would you like to verify?"
        text="Describe the systems you compare and the errors you need to catch. Keep the records on your own infrastructure."
        href={"/contact/?intent=" + item.slug}
        action="Discuss this use case"
      />
    </>
  );
}
