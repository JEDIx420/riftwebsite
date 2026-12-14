import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/investors/",
  "For investors",
  "Rift is building record-level verification into enterprise data and agent workflows. Explore our tests and request a briefing.",
);

export default function InvestorsPage() {
  return (
    <>
      <section className="vista">
        <div className="wrap">
          <h1>
            Who checks the <em>agent?</em>
          </h1>
          <p className="lead">
            As AI agents take on more work, teams need a way to verify what changed before approving the
            next step. That’s where Rift fits.
          </p>
          <Link href="/contact/?intent=investor" className="button">
            Request a briefing <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <article className="wrap prose">
        <h2>Start with a decision that matters</h2>
        <p>
          Can we switch customers to a new billing system? A team can balance every invoice total and
          still charge the wrong amount on individual lines. Rift compares expected charges with the new
          bills and identifies the specific exceptions for finance to review.
        </p>
        <h2>Extend the same idea to agents</h2>
        <p>
          An agent can call Rift to check the numbers behind its answer. A separate pilot tested the
          handoff itself, checking whether required files and current test results reached the reviewer.
          Rift paused six of ten handoffs under the pilot rules.
        </p>
        <p>
          <Link href="/benchmarks/">Explore the test results</Link> for billing, data volume and AI agent
          workflows.
        </p>
        <h2>Where we’re headed</h2>
        <p>
          We’re preparing private evaluations for teams that compare data across systems. We want to
          measure how quickly people can move from an unexpected difference to a decision they can
          defend. Our commercial model combines enterprise licensing with integration work where needed.
        </p>
        <Link className="text-link" href="/contact/?intent=investor">
          Contact the team <ArrowRight size={17} />
        </Link>
      </article>
    </>
  );
}
