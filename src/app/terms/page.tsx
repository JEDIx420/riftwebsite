import Link from "next/link";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/terms/",
  "Terms of service",
  "Terms for using the Rift website, requesting early access and reviewing product examples and test results.",
);

export default function TermsPage() {
  return (
    <article className="wrap prose">
      <h1>Terms of service</h1>
      <p className="lead">
        These terms cover your use of the Rift website, which Eagle Eye Research and Deployment Labs
        Private Limited operates.
      </p>

      <h2>Examples and test results</h2>
      <p>
        The site describes Rift’s design, proposed uses and results from specific tests. Your results may
        vary with your data, hardware and setup.
      </p>

      <h2>Early access and agreements</h2>
      <p>
        Requesting early access or an evaluation creates no contract or obligation to deliver the
        product. Only a signed service agreement or commercial licence establishes binding commercial
        commitments. Read our <Link href="/licensing/">licensing terms</Link> for details on evaluations
        and production use.
      </p>

      <h2>Intellectual property</h2>
      <p>
        Eagle Eye Research and Deployment Labs Private Limited exclusively owns Rift’s trademarks, trade
        names, brand assets, architecture documentation and software designs.
      </p>

      <h2>External links</h2>
      <p>
        This site links to <a href="https://eagleeyesystems.in/">Eagle Eye</a> and other resources. Eagle
        Eye takes no responsibility for content published by third parties.
      </p>

      <h2>Questions about these terms</h2>
      <p>
        <Link href="/contact/">Contact the team</Link> or email{" "}
        <a href="mailto:jay@eagleeyesystems.in">jay@eagleeyesystems.in</a>.
      </p>
      <p>Last updated 14 December 2026.</p>
    </article>
  );
}
