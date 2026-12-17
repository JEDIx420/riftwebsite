"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, FileSpreadsheet, ScanLine, SearchCheck } from "lucide-react";
import type { UseCase } from "@/content/useCases";
import { Mark } from "./Brand";
import styles from "./example.module.css";

const labels: Record<string, string> = {
  billing: "Billing",
  "data-engineering": "Migrations",
  payments: "Payments",
};

export function Comparison({ item }: { item: UseCase }) {
  const [review, setReview] = useState(false);
  const needsReview = item.rows.map(([, source, target, expected = source]) => target !== expected);
  const count = needsReview.filter(Boolean).length;
  const isPayment = item.slug === "payments";
  const total = isPayment ? "$32.50" : item.slug === "charges" ? "$250.00" : null;
  const download = isPayment
    ? "/examples/fee-comparison.json"
    : item.slug === "usage"
      ? "/examples/usage/report.json"
      : null;
  return (
    <div className={styles.panel} data-reading-break="">
      <div className={styles.top}>
        <span>
          <Mark /> {item.title}
        </span>
        <span>Illustration</span>
      </div>
      <div className={styles.body}>
        <table>
          <caption>Sample {item.title.toLowerCase()} comparison</caption>
          <thead>
            <tr>
              <th scope="col">{isPayment ? "Payment" : "Record"}</th>
              <th scope="col">{item.sourceLabel}</th>
              <th scope="col">{item.targetLabel}</th>
            </tr>
          </thead>
          <tbody>
            {item.rows.map(([key, source, target], index) => {
              const flagged = needsReview[index];
              return (
                <tr key={key} className={review && flagged ? styles.flag : undefined}>
                  <th scope="row">{isPayment ? key.replace("Payment ", "#") : key}</th>
                  <td>{source}</td>
                  <td>
                    {target}
                    {review &&
                      (flagged ? (
                        <ScanLine size={16} aria-label="Review" />
                      ) : (
                        <Check size={16} aria-label="Checked" />
                      ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
          {total && (
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td>{total}</td>
                <td>{total}</td>
              </tr>
            </tfoot>
          )}
        </table>
        <div aria-live="polite">
          {review && (
            <div className={styles.result}>
              <strong>
                <SearchCheck size={20} />
                {count} {count === 1 ? "item needs" : "items need"} review
              </strong>
              <p>{item.finding}</p>
            </div>
          )}
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={review ? "text-link" : "button"}
            onClick={() => setReview(!review)}
          >
            {review ? (
              "Reset example"
            ) : (
              <>
                Compare records <ArrowRight size={17} />
              </>
            )}
          </button>
          {download && (
            <a className={styles.download} href={download} download>
              <FileSpreadsheet size={16} /> Download result
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function Example({ cases }: { cases: UseCase[] }) {
  const [active, setActive] = useState(0);
  const item = cases[active];
  return (
    <section id="examples" className={"wrap section " + styles.split}>
      <div>
        <h2 className="heading">{item.headline}</h2>
        <p className="lead">{item.scenario}</p>
        <div className={styles.picker} role="group" aria-label="Choose a sample">
          {cases.map((option, i) => (
            <button
              type="button"
              key={option.slug}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
            >
              {labels[option.slug] ?? option.title}
            </button>
          ))}
        </div>
        <Link href={"/solutions/" + item.slug + "/"} className="text-link">
          Review this example <ArrowRight size={18} />
        </Link>
      </div>
      <Comparison key={item.slug} item={item} />
    </section>
  );
}
