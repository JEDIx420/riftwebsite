"use client";

import { useState } from "react";
import { DeskHeader } from "@/components/PayoutReview";
import { money, payoutExample } from "@/content/payouts";
import s from "@/components/payout.module.css";
import styles from "./investigation.module.css";

// A browser illustration using the same invented ledger as the payout guide.
// No model call, customer uploads or private PGDS implementation in the client.
const rows = payoutExample();
const gaps = rows.filter((row) => !row.matched);
const conflict = rows.find((row) => row.matched && !row.fits)!;

export function FeeInvestigation() {
  const [all, setAll] = useState(false);
  const visible = all ? rows : gaps;

  return (
    <div className={s.panel} id="fee-check">
      <DeskHeader title="Practice investigation" />
      <div className={s.body}>
        <div className={s.line}>
          <h2>Missing fees?</h2>
          <span>On hold</span>
        </div>
        <div role="group" aria-label="Payouts to check" className={s.choices}>
          <button aria-pressed={!all} onClick={() => setAll(false)}>
            Only the gaps
          </button>
          <button aria-pressed={all} onClick={() => setAll(true)}>
            All {rows.length} batches
          </button>
        </div>
        <div className={s.answer + " " + s.timeline} aria-live="polite" aria-atomic="true">
          <div aria-hidden={all}>
            <strong>The fee rule fits both gaps.</strong>
            Four other batches already balance. Select “All 6 batches” to see
            what the same rule would do to them.
          </div>
          <div aria-hidden={!all}>
            <strong>Reject the rule. It breaks {conflict.id}.</strong>
            The processor, bank and ledger agree on {money(conflict.net)}.
            Adding back the {money(conflict.fee)} fee predicts {money(conflict.predicted)}.
            Keep this payout unchanged.
          </div>
        </div>
        <table aria-label="Proposed ledger amount compared with actual postings">
          <thead>
            <tr>
              <th scope="col">Batch</th>
              <th scope="col">Net + fee</th>
              <th scope="col">Ledger</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id} className={!row.fits ? s.conflict : !row.matched ? s.gap : undefined}>
                <th scope="row">{row.id}</th>
                <td>{money(row.predicted, row.currency)}</td>
                <td>{money(row.ledger, row.currency)}</td>
                <td>{!row.fits ? "Conflict" : row.matched ? "Unchanged" : "Fits gap"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={s.note}>
          The rule adds the processing fee back to each net payout.
          This illustration runs in your browser with invented payments and no AI service.
        </p>
        <div className={styles.foot} aria-hidden="true">
          <span>{visible.length} of {rows.length} batches checked</span>
          <span className={styles.ticks}>
            {rows.map((row, index) => (
              <i key={row.id} data-state={index >= visible.length ? "pending" : row.fits ? "fit" : "conflict"} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
