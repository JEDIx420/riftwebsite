import Link from "next/link";
import { pageMeta } from "@/content/site";

export const metadata = pageMeta(
  "/licensing/",
  "Licensing",
  "How to evaluate Rift, arrange a commercial licence and check the terms of earlier releases.",
);

export default function LicensingPage() {
  return (
    <article className="wrap prose">
      <h1>Software licensing</h1>
      <p className="lead">
        You can request a time-limited evaluation to test Rift on your own infrastructure before
        arranging a commercial licence.
      </p>

      <h2>Evaluating Rift</h2>
      <p>
        Qualified teams may receive a non-exclusive licence to compare their internal records and measure
        performance. Evaluations, benchmarks and pilot deployments require separate written terms,
        including a mutual confidentiality agreement.
      </p>
      <p>
        <Link href="/contact/">Request an evaluation</Link> or email{" "}
        <a href="mailto:jay@eagleeyesystems.in">jay@eagleeyesystems.in</a>. Describe the systems you want
        to compare and the result you need. Please keep sensitive records and credentials out of your
        request.
      </p>

      <h2>Commercial use</h2>
      <p>
        The Rift Proprietary Commercial Software License took effect on 17 October 2026. Commercial
        deployment, production use and access to private builds require a signed agreement with Eagle Eye
        Research and Deployment Labs Private Limited.
      </p>
      <p>
        The agreement defines which versions you can use, where you can run them and for how long. Unless
        Eagle Eye authorises it in writing or applicable law requires it, you may not redistribute the
        source code, publish a mirror, sublicense the software or resell it.
      </p>

      <h2>Earlier releases</h2>
      <p>
        Existing Apache License 2.0 grants for historical releases v0.1.1 and earlier remain valid under
        their original terms. Those grants do not extend to later proprietary engine updates,
        investigation tools, runtime components or the console.
      </p>
      <p>
        Third-party components retain their own licences. Distributions must preserve the corresponding
        copyright, licence and attribution notices.
      </p>
    </article>
  );
}
