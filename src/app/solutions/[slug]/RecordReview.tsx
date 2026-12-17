"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, ScanLine } from "lucide-react";
import type { UseCase } from "@/content/useCases";
import styles from "./case.module.css";

export function RecordReview({ rows }: Pick<UseCase, "rows">) {
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      rows.findIndex(([, source, actual, expected = source]) => expected !== actual),
    ),
  );
  const [identifier, source, actual, expected = source] = rows[index];
  const match = expected === actual;

  return (
    <div className={styles.review} role="group" aria-label="Inspect sample records">
      <div className={styles.controls}>
        <p>Sample review</p>
        <div>
          <button
            type="button"
            aria-label="Previous check"
            onClick={() => setIndex((index + rows.length - 1) % rows.length)}
          >
            <ChevronLeft size={19} />
          </button>
          <span>
            {index + 1} / {rows.length}
          </span>
          <button
            type="button"
            aria-label="Next check"
            onClick={() => setIndex((index + 1) % rows.length)}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
      <div role="status" aria-atomic="true">
        <div className={styles.line} key={identifier}>
          <h3>{identifier}</h3>
          <dl>
            <div>
              <dt>Expected</dt>
              <dd>{expected}</dd>
            </div>
            <div>
              <dt>Recorded</dt>
              <dd>{actual}</dd>
            </div>
          </dl>
        </div>
        <p className={match ? styles.match : styles.flag}>
          {match ? (
            <>
              <Check size={18} /> Matches expected value
            </>
          ) : (
            <>
              <ScanLine size={18} /> Needs review
            </>
          )}
        </p>
      </div>
    </div>
  );
}
