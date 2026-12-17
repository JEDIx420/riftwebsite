import { Policy } from "@/components/Policy";
import Link from "next/link";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/terms/",
  "Terms of service",
  "Terms for using the Rift website and reconciliation lab, requesting early access and reviewing test results.",
);

export default function TermsPage() {
  return (
    <Policy
      title={
        <>
          Terms of <em>service</em>
        </>
      }
      intro="These terms cover your use of the Rift website, which Eagle Eye Research and Deployment Labs Private Limited operates."
      sections={[
        {
          id: "examples",
          heading: "Examples and test results",
          body: (
            <p>
              The site describes Rift’s design, proposed uses and results from specific tests. Browser simulations illustrate workflows. Your
              results may vary with your data, hardware and setup.
            </p>
          ),
        },
        {
          id: "agreements",
          heading: "Early access and agreements",
          body: (
            <p>
              Requesting early access or an evaluation creates no contract or obligation to deliver
              the product. Only a signed service agreement or commercial licence establishes binding
              commercial commitments. Read our <Link href="/licensing/">licensing terms</Link> for
              details on evaluations and production use.
            </p>
          ),
        },
        {
          id: "intellectual-property",
          heading: "Intellectual property",
          body: (
            <p>
              Eagle Eye Research and Deployment Labs Private Limited exclusively owns Rift’s
              trademarks, trade names, brand assets, architecture documentation and software
              designs.
            </p>
          ),
        },
        {
          id: "external-links",
          heading: "External links",
          body: (
            <p>
              This site links to <a href="https://eagleeyesystems.in/">Eagle Eye</a> and other
              resources. Eagle Eye takes no responsibility for content published by third parties.
            </p>
          ),
        },
        {
          id: "questions",
          heading: "Questions about these terms",
          body: (
            <p>
              <Link href="/contact/">Contact the team</Link> or email{" "}
              <a href="mailto:jay@eagleeyesystems.in">jay@eagleeyesystems.in</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
