"use client";

import { useState } from "react";
import { Check, CircleAlert, Files } from "lucide-react";
import { deliveries } from "@/content/deliveryStudy";
import styles from "./delivery.module.css";

export function DeliveryReview() {
  const [detail, setDetail] = useState(false);
  const [file, setFile] = useState(4);
  const review = detail && deliveries[file].count > 0;
  return (
    <div className={styles.panel} data-reading-break="">
      <div className={styles.head}>
        <Files size={21} />
        <strong>Customer exports</strong>
        <span>Test replay</span>
      </div>
      <div className={styles.tabs} role="group" aria-label="Comparison method">
        <button type="button" aria-pressed={!detail} onClick={() => setDetail(false)}>
          Totals only
        </button>
        <button type="button" aria-pressed={detail} onClick={() => setDetail(true)}>
          Every line
        </button>
      </div>
      <div className={styles.list} role="group" aria-label="Choose a customer file">
        {deliveries.map(({ count }, i) => {
          const flagged = detail && count > 0;
          const Icon = flagged ? CircleAlert : Check;
          return (
            <button
              key={i}
              type="button"
              aria-pressed={file === i}
              data-flag={flagged}
              aria-label={`Customer ${i}, ${flagged ? "review" : "match"}`}
              onClick={() => setFile(i)}
            >
              <Icon size={17} aria-hidden="true" />
              {i}
            </button>
          );
        })}
      </div>
      <div className={styles.result} aria-live="polite" aria-atomic="true">
        <div>
          <strong>Customer {file}</strong>
          <span data-flag={review}>{review ? "Review" : detail ? "Match" : "Totals match"}</span>
        </div>
        <p>
          {detail
            ? deliveries[file].detail
            : "The approved and outgoing files have the same line count and total charge. Switch to Every line to check the individual records."}
        </p>
      </div>
    </div>
  );
}
