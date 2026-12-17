import { Plans } from "@/components/Plans";
import { Roi } from "@/components/Settlement";
import finance from "../payments.module.css";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { email, pageMeta } from "@/content/site";
import { LicenceGuide } from "./LicenceGuide";
import styles from "./licensing.module.css";

export const metadata = pageMeta(
  "/licensing/",
  "Pricing, pilots and licensing",
  "See indicative pricing for finance teams, estimate monthly return using measured settlement review times and plan a private pilot.",
);

const terms = [
  {
    id: "evaluation",
    heading: "Evaluations and pilots",
    text: "Evaluations, benchmarks and pilots require separate written terms. A pilot can compare Rift with an existing migration or finance check on your own infrastructure, using accuracy, run time and resource use as agreed measures.",
  },
  {
    id: "production",
    heading: "Production and private builds",
    text: "Commercial deployment, production use and access to private builds require a signed agreement with Eagle Eye Research and Deployment Labs Private Limited. The Rift Proprietary Commercial Software License took effect on 17 October 2026 and covers internal use within the agreed scope and term.",
  },
  {
    id: "implementation",
    heading: "Integration and support",
    text: "Tell us which systems you need to connect, where the comparison will run and who will operate it. Custom integrations, implementation work and ongoing support can be scoped separately with Eagle Eye.",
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
      <Plans />
      <section id="calculator" className={finance.wash}>
        <div className={"wrap " + finance.split + " " + finance.calculator}>
          <div>
            <div className={finance.label}>
              Pilot calculator · Your inputs only
            </div>
            <h2 className="heading">
              Would a pilot <em>pay off?</em>
            </h2>
            <p className="lead">
              Time the same settlement from file preparation through
              investigation and approval in both workflows. Count active minutes
              for everyone involved. Include repeated checks after a correction.
            </p>
            <p className={finance.note}>
              Multiply the change in minutes by monthly volume and hourly cost,
              then divide by 60. Subtract monthly licence and operating costs,
              including any share of setup fees. Values stay in this tab. No
              savings are assumed.
            </p>
            <Link className="text-link" href="/contact/?intent=payments">
              Request a settlement pilot <ArrowRight size={17} />
            </Link>
          </div>
          <Roi />
        </div>
      </section>
      <LicenceGuide />

      <section className={"wrap section " + styles.terms}>
        <div>
          <h2 className="heading">
            What the licence <em>covers.</em>
          </h2>
          <p className="lead">
            Your agreement specifies where you can run Rift, which version you
            can use and for how long.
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
              Describe your intended deployment, the systems involved and the
              support you need. Please leave out customer records and
              credentials.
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
