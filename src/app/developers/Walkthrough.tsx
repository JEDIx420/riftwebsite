"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, Check, Copy, FileJson, Terminal as Prompt } from "lucide-react";
import report from "../../../public/examples/fee-comparison.json";
import styles from "./guide.module.css";

const command = (selfCheck = false) =>
  `rift compare processor.csv ${selfCheck ? "processor.csv" : "bank.csv"} --schema fees.json --key payment_id --output json --non-interactive`;

function CopyButton({ value, label }: { value: string; label: string }) {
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

type Payment = { id: string; processor: number; bank: number };
const dollars = (cents: number) => "$" + (cents / 100).toFixed(2);

export function Terminal({ payments }: { payments: Payment[] }) {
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
          <b>rift compare</b> processor.csv {selfCheck ? "processor.csv" : "bank.csv"} {"\\\n"}
          {"  "}
          <i>--schema</i> fees.json <i>--key</i> payment_id {"\\\n"}
          {"  "}
          <i>--output</i> json <i>--non-interactive</i>
        </code>
      </pre>
      <div className={styles.preview}>
        <table>
          <caption>Sample comparison</caption>
          <thead>
            <tr>
              <th>ID</th>
              <th>Processor</th>
              <th>{selfCheck ? "Same file" : "Bank"}</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(({ id, processor, bank }) => {
              const value = selfCheck ? processor : bank;
              const diff = value - processor;
              return (
                <tr key={id}>
                  <th scope="row">{id}</th>
                  <td>{dollars(processor)}</td>
                  <td key={value}>{dollars(value)}</td>
                  <td key={diff} className={diff ? styles.changed : styles.match}>
                    {diff ? (diff > 0 ? "+" : "−") + dollars(Math.abs(diff)) : "Match"}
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
            {selfCheck ? "Compare with bank" : "Compare file to itself"}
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
        print(row["key"]["payment_id"])
elif run.returncode != 0:
    print(run.stderr, file=sys.stderr)

raise SystemExit(run.returncode)`;

const tabs = {
  Changes: {
    code: JSON.stringify({ discrepancies: report.discrepancies }, null, 2)
      .replace(/\{\s+"payment_id": "(\d+)"\s+\}/g, '{"payment_id": "$1"}')
      .replace(/\[\s+"fee_usd"\s+\]/g, '["fee_usd"]'),
    detail:
      "Both rows changed in fee_usd. The report identifies the payment and field. Read the original CSVs to see the amounts.",
  },
  Summary: {
    code: JSON.stringify({ summary: report.summary }, null, 2),
    detail: "Rift checked three payments. One matched, two changed and neither file had an extra row.",
  },
  Python: {
    code: python,
    detail:
      "Run this Python 3 script in the sample folder to print the changed IDs. It keeps Rift’s exit code so your pipeline can pause for review.",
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
        <a className="text-link" href="/examples/fee-comparison.json">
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
