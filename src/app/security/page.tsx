import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { email, pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/security/",
  "Security and data handling",
  "See how Rift uses read-only sources, local processing and separate reports, and which controls stay with your team.",
);

export default function SecurityPage() {
  return (
    <article className="wrap prose">
      <h1>
        Run checks where your <em>data lives.</em>
      </h1>
      <p className="lead">
        Rift can run on your infrastructure. You choose what it reads, where it writes reports, and who
        gets to see the results.
      </p>
      <h2>Read the source without changing it</h2>
      <p>
        Start with approved exports or a read-only database account. Rift compares the records you
        specify. Your source systems keep control over changes, refunds and approvals.
      </p>
      <h2>Separate reports from source data</h2>
      <p>
        Large comparisons can use temporary files. The optional scheduled worker also writes job status
        and history to a separate database. Both temporary files and results can contain business
        identifiers or values. Keep them in controlled storage and apply your access and retention
        policies.
      </p>
      <h2>Decide what the agent can see</h2>
      <p>
        A comparison can run without an AI model. For an agent workflow, you can pass a summary and
        selected differences to an approved agent. We’re building an option to run that agent locally
        with a model sized for your hardware. Your team decides which records it can read. See{" "}
        <a href="https://eagleeyesystems.in/solutions/private-ai-infrastructure">
          how Eagle Eye sets up private AI infrastructure
        </a>
        .
      </p>
      <h2>Review the evidence</h2>
      <p>
        Recorded fingerprints help detect changes when you compare them with a trusted copy. A
        fingerprint alone cannot verify who approved an action. Keep the approval record in your existing
        review system.
      </p>
      <h2>Discuss your environment</h2>
      <p>
        For deployment questions or to report a concern, contact <a href={"mailto:" + email}>{email}</a>.
        Describe the issue without sharing credentials or customer data.
      </p>
      <Link className="button" href="/contact/?intent=evaluation">
        Request an evaluation <ArrowRight size={18} />
      </Link>
    </article>
  );
}
