"use client";

import { useState } from "react";
import { ArrowRight, Files, RotateCcw } from "lucide-react";
import styles from "./recheck.module.css";

// The recorded replacement was in the first key range. This replay only
// illustrates the published runs and never accesses a visitor's files.
const snapshots = [
  {
    name: "Initial comparison",
    count: "3,200 differences",
    work: "100 groups compared",
    detail: "Rift compared both datasets and saved the result for each group of records.",
    action: "Replace one file",
  },
  {
    name: "One file replaced",
    count: "1 group to recheck",
    work: "99 results reusable",
    detail:
      "Rift read all 300 files. The replacement affects the first 10 million records on each side.",
    action: "Recheck the group",
  },
  {
    name: "Updated comparison",
    count: "3,187 differences",
    work: "99 results reused",
    detail:
      "The replacement fixed 15 issues and introduced two. A fresh comparison confirmed the same result.",
    action: "Start again",
  },
];

export function Recheck() {
  const [step, setStep] = useState(0);
  const current = snapshots[step];
  return (
    <div
      className={styles.panel}
      data-reading-break=""
      role="group"
      aria-label="Incremental comparison simulation"
    >
      <div className={styles.header}>
        <Files size={20} /> <strong>{current.name}</strong>
        <span>Simulation</span>
      </div>
      <div className={styles.grid} data-step={step} aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className={styles.status}>
          <strong>{current.count}</strong>
          <span>{current.work}</span>
        </div>
        <p>{current.detail}</p>
      </div>
      <button
        type="button"
        className={step === 2 ? "button secondary" : "button"}
        onClick={() => setStep((step + 1) % snapshots.length)}
      >
        {current.action}
        {step === 2 ? <RotateCcw size={16} /> : <ArrowRight size={16} />}
      </button>
    </div>
  );
}
