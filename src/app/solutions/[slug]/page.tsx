import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Comparison } from "@/components/Example";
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
  return (
    <>
      <div className="fade">
        <section className="wrap section side-by-side">
          <div>
            <h1>{item.headline}</h1>
            <p className="lead">{item.scenario}</p>
            <Link href="/solutions/" className="text-link">
              <ArrowLeft size={17} /> All use cases
            </Link>
          </div>
          <Comparison item={item} />
        </section>
      </div>
      <section className="wrap process">
        <h2 className="heading">
          How it <em>works.</em>
        </h2>
        <ol className="steps">
          {item.steps.map(({ title, body }, i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <div className="callout">
          <div>
            <h3>In this example</h3>
            <p>
              {item.finding} {item.nextStep}
            </p>
          </div>
          <Link className="text-link" href={"/benchmarks/#" + (testID[item.slug] ?? "accuracy")}>
            See how we test Rift <ArrowRight size={17} />
          </Link>
        </div>
        {resource && (
          <a className="text-link related" href={resource[1]}>
            {resource[0]} <ArrowRight size={17} />
          </a>
        )}
      </section>
      <Closing
        title="Where do your records disagree?"
        text="Bring one question to a private evaluation. Start with a description of your workflow, and keep your records on your own systems."
        href={"/contact/?intent=" + item.slug}
      />
    </>
  );
}
