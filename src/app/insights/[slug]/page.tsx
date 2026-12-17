import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { articles, flagshipSlug } from "@/content/articles";
import { pageMeta, siteURL } from "@/content/site";
import { Comparison } from "@/app/benchmarks/Comparison";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function lookup({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata(props: Props) {
  const article = await lookup(props);
  const metadata = pageMeta("/insights/" + article.slug + "/", article.title, article.intro);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article" as const, section: article.category },
  };
}

export default async function ArticlePage(props: Props) {
  const article = await lookup(props);
  const isFlagship = article.slug === flagshipSlug;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.intro,
    articleSection: article.category,
    mainEntityOfPage: new URL("/insights/" + article.slug + "/", siteURL).href,
    author: { "@type": "Organization", name: "Eagle Eye Systems" },
  };
  return (
    <article className="wrap prose">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className="article-back">
        <Link className="text-link" href="/insights/">
          <ArrowLeft size={16} /> Field notes
        </Link>{" "}
        · {article.category}
      </div>
      <h1>{article.title}</h1>
      <p className="lead">{article.intro}</p>
      {article.slug === "reconcile-payouts-to-bank-deposits" && (
        <p><a href="/examples/split-payout.csv" download>Download the B101 practice worksheet (CSV)</a>
          {" "}· Five fictional rows. Amounts are in USD and deductions are positive.</p>
      )}
      {article.sections.map(([title, text, visual]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
          {visual === "comparison" && <Comparison />}
        </section>
      ))}
      {isFlagship && (
        <p>
          <a href="/reconciliation-lab/#incremental">Try the recheck simulation</a> to see what Rift
          can reuse when one file changes.
        </p>
      )}
      <Link href={article.link} className="button">
        {article.action} <ArrowRight size={17} />
      </Link>
    </article>
  );
}
