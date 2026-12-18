import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PayoutReview } from "@/components/PayoutReview";
import { Closing } from "@/components/Section";
import { payoutGuide } from "@/content/payouts";
import { ComparisonHero } from "../ComparisonHero";
import s from "./case.module.css";

const checks = [
  ["Start with the same settlement window", "Confirm the reference, cutoff and currency. B101 settled the next day in two deposits. Keep the separate €12 refund out of the USD total."],
  ["Trace the deposits", "The $100 and $60 deposits both reference B101. Together they match the processor’s $160 payout. The ledger shows $164. The other $1.50 difference is on B102."],
  ["Test the idea on payments that match", "The $4 and $1.50 gaps equal the fees. But adding back a fee on every batch would put B103 at $50. Its original ledger entry, bank deposit and processor report all show $49."],
];

export function Payments() {
  return (
    <>
      <ComparisonHero panel={<PayoutReview />}>
        <h1>Why is the ledger <em>$5.50 higher than the bank?</em></h1>
        <p className="lead">
          The processor and the bank agree on $357.50. The ledger shows $363.00.
          Two payouts explain the gap. Could the ledger have left out fees?
        </p>
        <p className="lead">
          Try a second ledger with B103 at $50. Watch how a single entry changes
          the answer. Both examples use simulated payments.
        </p>
        <a className="text-link" href="#trace">Trace the original $5.50 difference ↓</a>
      </ComparisonHero>
      <section id="trace" className={"wrap section " + s.workflow}>
        <div className={s.method}>
          <h2 className="heading">Follow the money <em>to the ledger.</em></h2>
          <ol>{checks.map(([title, text], i) => (
            <li key={title}><span aria-hidden="true">0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
          ))}</ol>
        </div>
        <div className={s.local}>
          <h2 className="heading">What should <em>you do next?</em></h2>
          <p>Leave the correct $49 payout alone. Check the fee schedule and the original
            postings for B101 and B102. Ask for a corrected export if those entries are wrong.</p>
          <p>In the second export, all three gaps fit the fee rule. That still leaves
            a question for the analyst. Did the ledger intentionally record gross amounts,
            with fees posted elsewhere?</p>
          <p><Link href="/agentic-reconciliation/#pgds" className="text-link">See how PGDS tests a fee rule <ArrowRight size={16} /></Link></p>
          <p><Link href={payoutGuide} className="text-link">Work through a split deposit <ArrowRight size={16} /></Link></p>
          <p><Link href="/product/#review-history" className="text-link">Follow the corrected file to sign-off <ArrowRight size={16} /></Link></p>
          <p><Link href="/security/#model-access" className="text-link">Check what AI can see <ArrowRight size={16} /></Link></p>
        </div>
      </section>
      <Closing title="Which payout held up your last close?"
        text="Start with two exports and one discrepancy you’ve resolved. We’ll scope a three-source reconciliation separately. Describe the issue without sharing files."
        href="/contact/?intent=payments" action="Request a settlement pilot" />
    </>
  );
}
