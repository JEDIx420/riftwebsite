import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { email, pageMeta } from "@/content/site";
import { LicenceGuide } from "./LicenceGuide";
import styles from "./licensing.module.css";

export const metadata = pageMeta(
  "/licensing/",
  "Licensing",
  "How to evaluate Rift, arrange a commercial licence and check the terms of earlier releases.",
);

const terms = [
  {
    id: "evaluation",
    heading: "Evaluations and pilots",
    text: "Qualified teams may receive a time-limited, non-exclusive licence to test Rift internally. Evaluations, benchmarks and pilot deployments require separate written terms, including a mutual confidentiality agreement.",
  },
  {
    id: "production",
    heading: "Production and private builds",
    text: "Commercial deployment, production use and access to private builds require a signed agreement with Eagle Eye Research and Deployment Labs Private Limited. The Rift Proprietary Commercial Software License took effect on 17 October 2026.",
  },
  {
    id: "redistribution",
    heading: "Sharing and resale",
    text: "You may not redistribute the source code, publish a mirror, sublicense Rift or resell it unless Eagle Eye authorises it in writing or applicable law requires it.",
  },
  {
    id: "earlier-releases",
    heading: "Earlier releases",
    text: "Existing Apache License 2.0 grants for v0.1.1 and earlier remain valid under their original terms. They do not extend to later proprietary engine updates, investigation tools, runtime components or the console.",
  },
  {
    id: "third-party",
    heading: "Third-party software",
    text: "Third-party components retain their own licences. Distributions must preserve the corresponding copyright, licence and attribution notices.",
  },
];

export default function LicensingPage() {
  return (
    <>
      <LicenceGuide />

      <section className={"wrap section " + styles.terms}>
        <div>
          <h2 className="heading">
            What the licence <em>covers.</em>
          </h2>
          <p className="lead">
            This is a guide to the terms. Your agreement sets the scope of your deployment.
          </p>
          <Link href="/security/" className="text-link">
            How Rift handles your data <ArrowRight size={17} />
          </Link>
        </div>
        <div>
          {terms.map(({ id, heading, text }) => (
            <section key={id} id={id} data-reveal>
              <h3>{heading}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </section>
      <section className="soft">
        <div className={"wrap " + styles.contact} data-reveal>
          <div>
            <h2>Questions about licensing?</h2>
            <p>
              Describe the systems you’d like to compare and the result you need. Please leave out
              sensitive records and credentials.
            </p>
          </div>
          <a className="text-link" href={"mailto:" + email}>
            {email} <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
    </>
  );
}
