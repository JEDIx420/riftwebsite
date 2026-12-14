import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ComparisonHero } from "../ComparisonHero";
import { briefs } from "./briefs";
import { RecordReview } from "./RecordReview";
import styles from "./case.module.css";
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
  return pageMeta("/solutions/" + item.slug + "/", item.title, item.summary);
}

export default async function UseCasePage(props: Props) {
  const item = await lookup(props);
  const testID: Record<string, string> = {
    agents: "agents",
    "agent-migrations": "migration",
    cloud: "billing",
    billing: "billing",
    "data-engineering": "scale",
    cybersecurity: "accuracy",
  };
  const resources: Record<string, [string, string]> = {
    agents: [
      "Practice an agent handoff in Eagle Eye Academy",
      "https://eagleeyesystems.in/academy/curriculum/14-agent-engineering/40-multi-session-handoff",
    ],
    "agent-migrations": [
      "Explore agent workflows with Eagle Eye",
      "https://eagleeyesystems.in/blog/enterprise-ai-orchestration-handbook-2026",
    ],
    cloud: [
      "Compare hosted and private AI costs for document search",
      "https://eagleeyesystems.in/tools/rag-cost-calculator",
    ],
    cybersecurity: [
      "Explore private AI access controls",
      "https://eagleeyesystems.in/solutions/private-ai-infrastructure",
    ],
    enterprise: ["Try Eagle Eye’s inventory comparison", "https://eagleeyesystems.in/rift"],
  };
  const resource = resources[item.slug];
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
          <ArrowLeft size={17} /> All use cases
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
        <div className={"wrap section " + styles.agent}>
          <div>
            <h2 className="heading">
              Ask the <em>local AI agent.</em>
            </h2>
            <p className="lead">
              We’re building a local model into Rift so your team can start an investigation with a
              question.
            </p>
            <Link href="/product/#agents" className="text-link">
              See how Rift checks the AI’s work <ArrowRight size={17} />
            </Link>
          </div>
          <div className={styles.prompt} data-reveal>
            <blockquote>“{brief.prompt}”</blockquote>
            <p>{brief.approach}</p>
          </div>
        </div>
      </section>
      <div className={"wrap " + styles.reading}>
        <Link className="text-link" href={"/benchmarks/#" + (testID[item.slug] ?? "accuracy")}>
          See how we test Rift <ArrowRight size={17} />
        </Link>
        {resource && (
          <a className="text-link" href={resource[1]}>
            {resource[0]} <ArrowUpRight size={17} />
          </a>
        )}
      </div>
      <Closing
        title="Where do your records disagree?"
        text="Bring one question to a private evaluation. Start with a description of your workflow, and keep your records on your own systems."
        href={"/contact/?intent=" + item.slug}
      />
    </>
  );
}
