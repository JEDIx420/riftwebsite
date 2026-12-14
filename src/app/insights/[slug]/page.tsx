import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { articles } from "@/content/articles";
import { pageMeta } from "@/content/site";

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
  return pageMeta("/insights/" + article.slug + "/", article.title, article.intro);
}

export default async function ArticlePage(props: Props) {
  const article = await lookup(props);
  return (
    <article className="wrap prose">
      <div className="article-back">
        <Link className="text-link" href="/insights/">
          <ArrowLeft size={16} /> Field notes
        </Link>{" "}
        · {article.category}
      </div>
      <h1>{article.title}</h1>
      <p className="lead">{article.intro}</p>
      {article.sections.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <Link href={article.link} className="button">
        {article.action} <ArrowRight size={17} />
      </Link>
    </article>
  );
}
