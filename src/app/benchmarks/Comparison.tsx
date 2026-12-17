"use client";

import { useState } from "react";
import { measurements } from "./results";
import styles from "./comparison.module.css";

export function Comparison() {
  const [index, setIndex] = useState(0);
  const result = measurements[index];
  return (
    <figure className={styles.card}>
      <figcaption>
        Rift and checkpointed DuckDB <span>Median of four runs</span>
      </figcaption>
      <div className={styles.switcher} role="group" aria-label="Choose a comparison">
        {measurements.map(({ title }, i) => (
          <button type="button" key={title} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {title}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {result.rows.map(([label, rift, duck]) => {
          const max = Math.max(parseFloat(rift), parseFloat(duck));
          return (
            <div key={label} className={styles.measure}>
              <strong>{label}</strong>
              {[rift, duck].map((value, i) => (
                <div key={i} className={styles.series}>
                  <span>{i === 0 ? "Rift" : "DuckDB"}</span>
                  <span className={styles.track} aria-hidden="true">
                    <span style={{ transform: "scaleX(" + parseFloat(value) / max + ")" }} />
                  </span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          );
        })}
        <div className={styles.note}>{result.note}</div>
      </div>
    </figure>
  );
}
