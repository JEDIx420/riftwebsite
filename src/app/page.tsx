import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  LockKeyhole,
  Files,
  SearchCheck,
  ClipboardCheck,
  Server,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { pageMeta, siteURL } from "@/content/site";
import { Valley } from "@/components/Valley";
import { EarlyAccess } from "@/components/EarlyAccess";
import { Chapters } from "@/components/Chapters";
import { Metric } from "@/components/Metric";
import { Settlement, Receipts } from "@/components/Settlement";
import { PayoutReview, TrySettlement } from "@/components/PayoutReview";
import { Plans } from "@/components/Plans";
import styles from "./home.module.css";
import s from "./payments.module.css";

const description =
  "Reconcile payouts with your bank and ledger. See how Rift’s PGDS engine tests fee explanations and flags payments a proposed fix would put out of balance.";
export const metadata = pageMeta(
  "/",
  "Rift — AI-assisted payment reconciliation for finance teams",
  description,
);
const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Rift",
  url: siteURL.href,
  description,
  applicationCategory: "BusinessApplication",
  image: new URL("/images/rift-valley-clear.webp", siteURL).href,
  publisher: {
    "@type": "Organization",
    name: "Eagle Eye Systems",
    legalName: "Eagle Eye Research and Deployment Labs Private Limited",
    url: "https://eagleeyesystems.in/",
  },
  featureList: [
    "Payment and settlement reconciliation",
    "Exception review and evidence export",
    "PGDS verification of proposed settlement explanations",
    "Incremental comparison of multi-file Parquet datasets",
  ],
};
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Chapters />
      <section data-chapter="" className={styles.hero + " " + s.hero}>
        <div className={styles.art} aria-hidden>
          <Image src="/images/rift-valley-clear.webp" alt="" preload fill />
        </div>
        <div className={"wrap " + s.top}>
          <div className={s.headline}>
            <div className={s.label}>For finance and payment operations teams</div>
            <h1>
              AI-assisted reconciliation. <em>Mathematically verified.</em>
            </h1>
            <p>
              Can you sign off on yesterday’s payouts? Rift compares your processor,
              bank and ledger. Our PGDS engine checks whether a proposed fix
              would put a correct payout out of balance.
            </p>
            <div className={s.actions}>
              <TrySettlement />
              <Link
                className="button secondary"
                href="/contact/?intent=payments"
              >
                Plan a private pilot <ArrowUpRight size={16} />
              </Link>
            </div>
            <span className={s.trust}>
              <LockKeyhole size={16} /> Runs on your infrastructure · Your team signs off
            </span>
          </div>
          <div className={s.preview} data-reading-break="">
            <PayoutReview compact />
          </div>
        </div>
        <a
          className={styles.down}
          href="#how-it-works"
          aria-label="See how Rift works"
        >
          <ArrowDown size={21} />
        </a>
        <Valley />
      </section>
      <section data-chapter="" id="investigation" className={s.wash}>
        <div className={"wrap " + s.split}>
          <div>
            <div className={s.label}>Agentic reconciliation · Practice example</div>
            <h2 className="heading">Two gaps explained. <em>One reason to pause.</em></h2>
            <p className="lead">
              The ledger is $4.00 higher on one payout and $1.50 higher on another.
              Both differences equal processing fees. It looks as if the ledger left them out.
            </p>
            <p className="lead">
              Ask the assistant to check the fee rule. PGDS tests it against all
              six batches and finds a $49 payout the rule would put out of balance.
            </p>
            <Link className="text-link" href="/agentic-reconciliation/">
              Explore agentic reconciliation <ArrowRight size={16} />
            </Link>
          </div>
          <div data-reading-break="">
            <h3>What should the analyst do?</h3>
            <p className="lead">Check the fee postings for B101 and B102. Leave B103 alone.
              Ask for a corrected export if the postings are wrong.</p>
            <h3>What does the controller see?</h3>
            <p className="lead">The original records, the revised file and the decision on
              each version. A new file requires a fresh review.</p>
            <p className={s.note}>Cloud AI is in private preview. This example uses
              simulated payments and runs in your browser without an AI provider.</p>
            <Link className="text-link" href="/product/">
              Follow the review to sign-off <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section data-chapter="" id="how-it-works" className={"wrap " + s.split}>
        <div>
          <div className={s.label}>
            Try it yourself · Sample USD payments
          </div>
          <h2 className="heading">
            The totals match. <em>The transactions don’t.</em>
          </h2>
          <p className="lead">
            Two payments are off by $2.50 in opposite directions. Both exports
            still add up to $32.50. Would you approve the settlement?
          </p>
          <ol className={s.steps}>
            <li>
              Select a payment or change a received amount. Leave it blank to
              simulate a missing entry.
            </li>
            <li>
              Load the corrected export, sign the sample and save the evidence.
              Change a value to reopen it.
            </li>
          </ol>
          <p className={s.note}>
            This three-payment exercise runs in this tab. Use invented amounts.
            In the private workspace, a separate reviewer signs the close.
          </p>
          <Link className="text-link" href="/product/">
            Explore payment operations <ArrowRight size={16} />
          </Link>
        </div>
        <div data-reading-break="">
          <Settlement />
        </div>
      </section>
      <section data-chapter="" id="explanations" className={s.wash}>
        <div className={"wrap " + s.split}>
          <div>
            <div className={s.label}>
              Public data study · New York taxi receipts
            </div>
            <h2 className="heading">
              One pattern explained <em>97.44% of the differences.</em>
            </h2>
            <p className="lead">
              The sum of the listed charges disagreed with the reported total on
              2,050,843 complete receipts. Rift found a calculation that
              reproduced 1,998,283 of those totals exactly.
            </p>
            <p className="lead">
              Rift checked every complete receipt, including the ones that
              already balanced. The remaining 52,560 differences fell into 57
              groups for investigation.
            </p>
            <p className={s.note}>
              This measures arithmetic agreement. It cannot establish
              overbilling, business intent or time saved.
            </p>
            <Link className="text-link" href="/benchmarks/#receipts">
              Inspect the research method <ArrowRight size={16} />
            </Link>
          </div>
          <div data-reading-break="">
            <Receipts />
          </div>
        </div>
      </section>
      <section data-chapter="" id="deployment" className={"wrap " + s.split}>
        <div>
          <div className={s.label}>Private deployment</div>
          <h2 className="heading">
            Keep financial data <em>inside your network.</em>
          </h2>
          <p className="lead">
            Run Rift on hardware you control. Your team keeps the source files,
            checks individual entries and retains the evidence behind each
            decision.
          </p>
          <p className="lead">
            Cloud AI is optional. You choose whether to send a question and
            whether to include PGDS rule categories and verdicts.
          </p>
          <Link className="text-link" href="/security/">
            How Rift handles your data <ArrowRight size={16} />
          </Link>
        </div>
        <figure className={s.boundary} data-reading-break="">
          <figcaption>
            <Server size={19} /> Your infrastructure · Local pilot
          </figcaption>
          {[
            [Files, "Source exports", "Processor · Bank · Ledger"],
            [
              SearchCheck,
              "Rift on your machine",
              "Validate files, compare payments, test explanations",
            ],
            [
              ClipboardCheck,
              "Finance review",
              "Investigate, correct and sign off",
            ],
            [
              ShieldCheck,
              "Local evidence",
              "Source references, decisions and run history",
            ],
          ].map(([Icon, title, text], i) => {
            const Glyph = Icon as typeof Server;
            return (
              <div key={i}>
                <Glyph size={22} />
                <span>
                  <b>{String(title)}</b>
                  {String(text)}
                </span>
                {i !== 3 && <ChevronDown size={18} />}
              </div>
            );
          })}
          <p>
            Source files stay on this host. The operator chooses whether to
            export a report. No external model is required.
          </p>
        </figure>
      </section>
      <section data-chapter="" id="performance" className={s.wash}>
        <div className={"wrap " + s.performance}>
          <div className={s.label}>
            Engineering evidence · Two separate tests
          </div>
          <h2 className="heading">
            A billion records <em>on a laptop.</em>
          </h2>
          <p className="lead">
            Comparing two prepared files and investigating a change across 77
            months of data are different jobs. Here’s what each took.
          </p>
          <div className={s.benches}>
            {[
              [
                "Synthetic billing comparison",
                "3.26 s",
                "15.68 s",
                "103.6 MiB",
                "3,200 known differences found across a billion records per side. Saved results supported later rechecks.",
                "billion",
              ],
              [
                "Public trip data with planted changes",
                "31.37 s",
                "212.47 s",
                "1,220 MiB",
                "A rule explained 553,609,812 changes. Rift isolated the one remaining cent across a billion prepared pairs.",
                "wide",
              ],
            ].map(([name, time, cpu, mem, summary, key]) => (
              <article data-metric="" key={name}>
                <h3>{name}</h3>
                <strong>
                  <Metric value={time} />
                </strong>
                <p>{summary}</p>
                <div>
                  CPU time <b>{cpu}</b> · Peak memory <b>{mem}</b>
                </div>
                <Link href={"/benchmarks/#" + key} className="text-link">
                  See method and comparison <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
          <p className={s.note} id="recheck">
            Active processing time on prepared inputs. The desktop pilot has
            smaller import limits.{" "}
            <Link href="/reconciliation-lab/#incremental">
              Try an incremental recheck →
            </Link>
          </p>
        </div>
      </section>
      <Plans home />
      <EarlyAccess />
    </>
  );
}
