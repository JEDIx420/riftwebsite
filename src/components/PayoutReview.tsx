"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Mark } from "./Brand";
import { money, payoutExample } from "@/content/payouts";
import { trackInvestigation } from "./analytics";
import s from "./payout.module.css";

export function DeskHeader({ title }: { title: string }) {
  return <div className={s.bar}><span><Mark /> Rift Desk</span>{title}</div>;
}

export function TrySettlement() {
  return <a className="button" href="#payout" onClick={() => trackInvestigation("open_investigation")}>
    Try a settlement <ArrowRight size={17} />
  </a>;
}

export function PayoutReview({ compact = false }: { compact?: boolean }) {
  const [second, setSecond] = useState(false);
  const [tested, setTested] = useState(false);
  const rows = payoutExample(second);
  const gaps = rows.filter(r => !r.matched && r.fits);
  const conflict = rows.find(r => r.matched && !r.fits);
  const visible = compact ? rows.slice(0, 3) : rows;
  const gap = rows.reduce((sum, row) => row.currency === "USD" ? sum + row.ledger - row.bank : sum, 0);
  const reveal = !compact || tested;
  return (
    <div className={s.panel} id="payout" tabIndex={-1} data-payout="">
      <DeskHeader title={compact ? "Practice data · USD" : "Practice data · 6 batches"} />
      <div className={s.body}>
        <div className={s.line}><h2>Daily settlement</h2><span>On hold</span></div>
        {!compact && (
          <div role="group" aria-label="Choose a practice ledger" className={s.choices}>
            {[false, true].map(alt => (
              <button key={String(alt)} aria-pressed={alt === second}
                onClick={() => {
                  if (second && !alt) trackInvestigation("view_counterexample");
                  setSecond(alt);
                }}>
                B103 at {alt ? "$50" : "$49"}
              </button>
            ))}
          </div>
        )}
        <div className={s.answer} aria-live="polite">
          {!reveal ? <>
            <strong>The ledger is {money(gap)} higher than the bank.</strong>
            Did the ledger leave out processing fees? Check the payouts that already match, too.
          </> : conflict ? <>
            <strong>The rule fits both gaps but fails on {conflict.id}.</strong>
            Adding back the {money(conflict.fee)} fee predicts {money(conflict.predicted)}.
            All three sources agree on {money(conflict.ledger)}. Check B101 and B102 separately.
          </> : <>
            <strong>All {gaps.length} gaps fit. The cause is still open.</strong>
            The ledger is {money(gap)} higher. The other three batches stay balanced.
            Check the fee postings before approving a correction.
          </>}
        </div>
        <table aria-label="Payouts by batch and currency">
          <thead><tr><th scope="col">Batch</th><th scope="col">Processor</th><th scope="col">Bank</th><th scope="col">Ledger</th></tr></thead>
          <tbody>{visible.map(r => (
            <tr key={r.id} className={!r.matched ? s.gap : reveal && !r.fits ? s.conflict : undefined}>
              <th scope="row">{r.id}</th>
              <td>{money(r.net, r.currency)}</td>
              <td>{money(r.bank, r.currency)}</td>
              <td>{money(r.ledger, r.currency)}</td>
            </tr>
          ))}</tbody>
        </table>
        <p className={s.note}>{compact ? "Three of five USD payouts shown. The other two balance." :
          "The two exports differ only on B103. The EUR refund stays separate from the USD total."}</p>
        {compact ? <div className={s.actions}>
          <button className="button" onClick={() => {
            if (!tested) trackInvestigation("view_counterexample");
            setTested(!tested);
          }}>
            {tested ? <>Reset example <RotateCcw size={15} /></> : <>Test the fee rule <ArrowRight size={16} /></>}
          </button>
          <Link href="/solutions/payments/" onClick={() => trackInvestigation("open_investigation")}>See all six batches →</Link>
        </div> :
          <details className={s.detail}>
            <summary>Check the fee calculation</summary>
            <p>For each batch, add the processing fee back to the processor’s net amount. Compare that prediction with the ledger.</p>
            <table aria-label="Predicted ledger if fees were omitted">
              <thead><tr><th scope="col">Batch</th><th scope="col">Fee</th><th scope="col">Net + fee</th><th scope="col">Result</th></tr></thead>
              <tbody>{rows.map(r => <tr key={r.id}>
                <th scope="row">{r.id}</th><td>{money(r.fee, r.currency)}</td><td>{money(r.predicted, r.currency)}</td>
                <td>{!r.fits ? "Conflict" : r.matched ? "Unchanged" : "Fits gap"}</td>
              </tr>)}</tbody>
            </table>
          </details>}
      </div>
    </div>
  );
}

const history = [
  ["On hold", "Analyst", "The ledger is $5.50 high.", "Both gaps equal fees. Applying the rule across the file would break B103. Check the postings for B101 and B102 against the fee schedule."],
  ["For review", "Analyst", "A corrected ledger arrives.", "B101 now shows $160.00 and B102 shows $98.50. B103 stays at $49.00. The accounts balance. Submit the new evidence for independent review."],
  ["Signed", "Reviewer", "The reviewer signs this version.", "The reviewer checks the source references, corrected amounts and totals. The evidence records the decision for this export."],
  ["Reopened", "Reviewer", "The bank replaces its file.", "The earlier sign-off remains in the history. Check the replacement file and its payment references before signing again."],
];

export function ReviewHistory() {
  const [step, setStep] = useState(0);
  const [status, role] = history[step];
  return (
    <div className={s.panel} id="review-history">
      <DeskHeader title="Illustrative timeline" />
      <div className={s.body}>
        <div className={s.line}><h2>Review history</h2><span>{status}</span></div>
        <ol className={s.history}>
          {history.map(([label, owner], i) => <li key={label}>
            <button onClick={() => setStep(i)} aria-current={step === i ? "step" : undefined}>
              <span>{i + 1}</span> {label} <small>{owner}</small>
            </button>
          </li>)}
        </ol>
        <div className={s.answer + " " + s.timeline} aria-live="polite" aria-atomic="true">
          {history.map(([label, , heading, explanation], i) =>
            <div key={label} aria-hidden={step !== i}>
              <strong>{heading}</strong>{explanation}
            </div>
          )}
        </div>
        <div className={s.actions}>
          <button className="button" onClick={() => setStep((step + 1) % history.length)}>
            {step === 3 ? "Start again" : "Next step"} <ArrowRight size={16} />
          </button>
          <span>{role} · {step + 1} of 4</span>
        </div>
      </div>
    </div>
  );
}
