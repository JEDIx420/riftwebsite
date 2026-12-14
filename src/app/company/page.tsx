import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/company/",
  "About Eagle Eye",
  "Meet the team building Rift and learn how we test reconciliation for people and AI agents.",
);

export default function CompanyPage() {
  return (
    <>
      <section className="vista">
        <div className="wrap">
          <h1>
            Built at <em>Eagle Eye.</em>
          </h1>
          <p className="lead">
            We’re building Rift for the people who have to answer a deceptively simple question. Did the
            right information make it to the other side?
          </p>
          <Link href="/contact/?intent=general" className="button">
            Talk to us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <article className="wrap prose">
        <h2>Why we’re building Rift</h2>
        <p>
          A finance team can finish a migration with every invoice total intact and still find a missing
          credit. An agent can report a successful test that belongs to yesterday’s code. In both cases,
          a summary hides the detail someone actually needs.
        </p>
        <p>
          Our work starts with comparing the underlying records. Then we test possible explanations and
          show which details still need judgment. We want the person making the decision to be able to
          inspect the evidence for themselves.
        </p>
        <h2>What we’re testing</h2>
        <p>
          We’ve compared millions of public trip records, tested deliberate billing errors and checked
          handoffs between AI agents. Our <Link href="/benchmarks/">test results</Link> explain what we
          changed, how we measured it and what Rift caught.
        </p>
        <h2>The company</h2>
        <p>
          Rift is developed by Eagle Eye Research and Deployment Labs Private Limited, based in India.
          We’re preparing early access for teams with a comparison they want to put to the test.
        </p>
        <p>
          Try the <a href="https://eagleeyesystems.in/rift">inventory reconciliation demo</a> on Eagle
          Eye’s site or explore our{" "}
          <a href="https://eagleeyesystems.in/solutions/private-ai-infrastructure">
            private AI infrastructure services
          </a>
          .
        </p>
        <a className="text-link" href="https://eagleeyesystems.in/">
          Visit Eagle Eye <ArrowUpRight size={16} />
        </a>
      </article>
    </>
  );
}
