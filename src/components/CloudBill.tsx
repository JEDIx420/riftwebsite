"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Mark } from "./Brand";
import styles from "./bill.module.css";

// The same storage line as the cloud walkthrough, with an adjustable contract rate.
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const invoice = 30000;

export function CloudBill() {
  const [rate, setRate] = useState(20);
  const delta = (invoice * rate) / 100;
  return (
    <div className={styles.bill} data-reading-break="">
      <div className={styles.prompt}>Did we get our cloud discount?</div>
      <div className={styles.response}>
        <div className={styles.brand}>
          <Mark />
          Rift <span>Sample investigation</span>
        </div>
        <p aria-live="polite">
          {rate === 0 ? (
            "The storage charge matches the contract."
          ) : (
            <>
              Storage was billed at full price. That’s <strong>{money.format(delta)} over</strong> the
              contract rate.
            </>
          )}
        </p>
        <dl>
          <div>
            <dt>Invoice</dt>
            <dd>{money.format(invoice)}</dd>
          </div>
          <div>
            <dt>Expected</dt>
            <dd>
              {money.format(invoice - delta)}
              <i aria-hidden="true" style={{ width: 100 - rate + "%" }} />
            </dd>
          </div>
        </dl>
        <label htmlFor="discount">
          Adjust the agreed discount <span>{rate}%</span>
        </label>
        <input
          type="range"
          min="0"
          max="50"
          step="5"
          id="discount"
          value={rate}
          aria-valuetext={rate + " percent"}
          onChange={(e) => setRate(+e.target.value)}
        />
        <Link className="text-link" href="/solutions/cloud/">
          Inspect the sample invoice <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
