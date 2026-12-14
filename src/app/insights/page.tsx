import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/content/articles";
import { pageMeta } from "@/content/site";
import { Closing } from "@/components/Section";

export const metadata = pageMeta(
  "/insights/",
  "Field notes",
  "Short reads from the team testing Rift, covering agents, data migrations and large file comparisons.",
);

export default function InsightsPage() {
  return (
    <>
      <section className="fade">
        <div className="wrap section">
          <div className="section-top">
            <h1>
              Inside the <em>tests.</em>
            </h1>
            <p className="lead">Short reads from the team building Rift.</p>
          </div>
          {articles.map((article) => (
            <Link key={article.slug} className="note-link" href={"/insights/" + article.slug + "/"}>
              <span>{article.category}</span>
              <div>
                <h2>{article.title}</h2>
                <p>{article.intro}</p>
              </div>
              <ArrowRight size={24} />
            </Link>
          ))}
        </div>
      </section>
      <Closing />
    </>
  );
}
