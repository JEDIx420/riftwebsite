import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/content/articles";
import { pageMeta } from "@/content/site";
import { Closing } from "@/components/Section";

export const metadata = pageMeta(
  "/insights/",
  "Payment reconciliation guides and research",
  "Work through a split deposit, investigate a billing error and see how Rift checks large files on your infrastructure.",
);

export default function InsightsPage() {
  return (
    <>
      <section className="fade">
        <div className="wrap section">
          <div className="section-top">
            <h1>
              Field <em>notes.</em>
            </h1>
            <p className="lead">
              Trace a payout across bank deposits and ledger entries. Learn what to check before sign-off, then explore the research behind Rift.
            </p>
          </div>
          {articles.map((article) => (
            <Link key={article.slug} className="note-link" href={"/insights/" + article.slug + "/"}>
              <span>{article.category}</span>
              <div>
                <h2>{article.title}</h2>
                <p>{article.intro}</p>
              </div>
              <ArrowRight size={24} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
      <Closing
        title="Where did your last settlement get stuck?"
        text="Describe a resolved discrepancy and the two exports your team used to investigate it. Keep the files on your systems."
        href="/contact/?intent=payments"
        action="Request a settlement pilot"
      />
    </>
  );
}
