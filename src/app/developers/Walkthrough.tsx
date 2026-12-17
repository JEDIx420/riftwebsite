"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  Check,
  CircleAlert,
  Copy,
  FileJson,
  Terminal as Prompt,
} from "lucide-react";
import lines from "../../../public/examples/usage/lines.json";
import report from "../../../public/examples/usage/report.json";
import styles from "./guide.module.css";

const command = (selfCheck = false) =>
  `rift compare approved.parquet ${selfCheck ? "approved.parquet" : "staged.parquet"} --schema usage.json --key line_id --strict-coverage --engine auto --output json --non-interactive`;

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [feedback, setFeedback] = useState<"copied" | "manual" | null>(null);
  const manual = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (feedback === "manual") manual.current?.select();
    if (feedback !== "copied") return;
    const timer = window.setTimeout(() => setFeedback(null), 1800);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback("copied");
    } catch {
      setFeedback("manual");
    }
  }

  return (
    <>
      <button className={styles.copy} type="button" onClick={copy}>
        {feedback === "copied" ? <Check size={16} /> : <Copy size={16} />}
        <span aria-live="polite">{feedback === "copied" ? "Copied" : label}</span>
      </button>
      {feedback === "manual" && (
        <div className={styles.manual}>
          <textarea ref={manual} aria-label="Select and copy the code" readOnly value={value} />
          <button onClick={() => setFeedback(null)}>Done</button>
        </div>
      )}
    </>
  );
}

export function CopyCommand() {
  return <CopyButton value={command()} label="Copy comparison command" />;
}

const dollars = (cents: number) => "$" + (cents / 100).toFixed(2);

export function Terminal() {
  const [selfCheck, setSelfCheck] = useState(false);
  const differences = selfCheck ? 0 : report.total_discrepancies;

  return (
    <div className={styles.terminal}>
      <div className={styles.bar}>
        <span>
          <Prompt size={18} /> Rift CLI
        </span>
        <CopyButton key={String(selfCheck)} value={command(selfCheck)} label="Copy command" />
      </div>
      <pre className={styles.command}>
        <code>
          <span aria-hidden="true">$ </span>
          <b>rift compare</b> approved.parquet {selfCheck ? "approved.parquet" : "staged.parquet"}{" "}
          {"\\\n"}
          {"  "}
          <i>--schema</i> usage.json <i>--key</i> line_id {"\\\n"}
          {"  "}
          <i>--strict-coverage</i> <i>--engine</i> auto {"\\\n"}
          {"  "}
          <i>--output</i> json <i>--non-interactive</i>
        </code>
      </pre>
      <div className={styles.preview}>
        <table>
          <caption>Customer IDs by billing line</caption>
          <thead>
            <tr>
              <th scope="col">Line</th>
              <th scope="col">Charge</th>
              <th scope="col">Approved</th>
              <th scope="col">{selfCheck ? "Same file" : "Staged"}</th>
            </tr>
          </thead>
          <tbody>
            {lines.map(({ line_id, approved, staged, bill_cents }) => {
              const actual = selfCheck ? approved : staged;
              const diff = actual !== approved;
              const Status = diff ? CircleAlert : Check;
              return (
                <tr key={line_id}>
                  <th scope="row">{line_id}</th>
                  <td>{dollars(bill_cents)}</td>
                  <td>{approved}</td>
                  <td key={actual} className={diff ? styles.changed : styles.match}>
                    {actual} <Status size={15} aria-hidden="true" />
                    <span className="sr-only">{diff ? "Mismatch" : "Match"}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className={styles.result}>
          <strong aria-live="polite" aria-atomic="true">
            {differences ? `${differences} differences · Exit 1` : "All match · Exit 0"}
          </strong>
          <button type="button" onClick={() => setSelfCheck(!selfCheck)}>
            <ArrowLeftRight size={15} />
            {selfCheck ? "Compare with staged file" : "Compare file to itself"}
          </button>
        </div>
      </div>
    </div>
  );
}

const python = `import json
import subprocess
import sys

args = """${command().replaceAll(" --", "\n--")}"""
run = subprocess.run(args.split(),
    capture_output=True, text=True)

if run.returncode == 1:
    data = json.loads(run.stdout)
    for row in data["discrepancies"]:
        print(row["key"]["line_id"])
elif run.returncode != 0:
    print(run.stderr, file=sys.stderr)

raise SystemExit(run.returncode)`;

const tabs = {
  Changes: {
    code: JSON.stringify({ discrepancies: report.discrepancies }, null, 2)
      .replace(/\{\s+"line_id": (\d+)\s+\}/g, '{"line_id": $1}')
      .replace(/\[\s+"tenant_id"\s+\]/g, '["tenant_id"]'),
    detail:
      "In the staged file, lines 102 and 103 differ in tenant_id. The report names each key and changed field. Open the local files to see the customer IDs.",
  },
  Summary: {
    code: JSON.stringify({ summary: report.summary }, null, 2),
    detail:
      "One line matched and two changed. Rift counts all differences even when the report only lists the first 100 by default. Use --max-diffs to change that limit.",
  },
  Python: {
    code: python,
    detail:
      "Run this Python 3 script in the sample folder. It prints 102 and 103 and passes exit code 1 to your job. Keep the file on hold for every nonzero exit.",
  },
};

export function Report() {
  const [active, setActive] = useState<keyof typeof tabs>("Changes");
  const { code, detail } = tabs[active];
  return (
    <div className={styles.report}>
      <div className={styles.options} role="group" aria-label="Report and integration examples">
        {Object.keys(tabs).map((title) => (
          <button
            type="button"
            aria-pressed={active === title}
            key={title}
            onClick={() => setActive(title as keyof typeof tabs)}
          >
            {title}
          </button>
        ))}
      </div>
      <pre key={active}>
        <code>{code}</code>
      </pre>
      <p aria-live="polite">{detail}</p>
      <div className={styles.bar}>
        <a className="text-link" href="/examples/usage/report.json">
          <FileJson size={17} /> Full report
        </a>
        <CopyButton
          key={active}
          label={active === "Python" ? "Copy script" : "Copy JSON"}
          value={code}
        />
      </div>
    </div>
  );
}
