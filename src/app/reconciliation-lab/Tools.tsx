"use client";
import { useState } from "react";
import { Download } from "lucide-react";
import styles from "./lab.module.css";

const money = (cents: number) =>
  "$" + (cents / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });

export function Billing() {
  const [amount, setAmount] = useState<number | null>(400);
  return (
    <div className={styles.panel}>
      <label>
        Amount moved in USD
        <input
          type="number"
          id="shift"
          min={0}
          max={120}
          step="0.01"
          defaultValue="4"
          required
          onChange={({ target }) =>
            setAmount(target.validity.valid ? Math.round(target.valueAsNumber * 100) : null)
          }
        />
      </label>
      {amount !== null && (
        <table>
          <thead>
            <tr>
              <th scope="col">Line</th>
              <th scope="col">Approved</th>
              <th scope="col">Billed</th>
            </tr>
          </thead>
          <tbody>
            {[12000, 8000, 5000].map((cents, i) => {
              const actual = cents + [-amount, amount, 0][i];
              return (
                <tr key={i}>
                  <th scope="row">{"ABC"[i]}</th>
                  <td>{money(cents)}</td>
                  <td data-change={actual !== cents}>{money(actual)}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Total</th>
              <td>$250</td>
              <td>$250</td>
            </tr>
          </tfoot>
        </table>
      )}
      <output id="simulate-out" aria-live="polite">
        {amount === null
          ? "Enter an amount from $0 to $120 in whole cents."
          : amount
            ? "Two changed lines. A total check passes."
            : "All three lines agree."}
      </output>
      {amount !== null && (
        <p>
          The absolute differences add up to {money(amount * 2)} because the same amount moves out
          of A and into B.
        </p>
      )}
    </div>
  );
}

function ledger(text: string) {
  const rows = text.trim().split(/\r?\n/);
  if (rows.shift() !== "id,cents" || !rows.length)
    throw Error("Use id,cents and at least one row.");
  const values = new Map<string, number>();
  for (const line of rows) {
    const [key, n, ...extra] = line.split(",");
    if (
      !key.trim() ||
      extra.length ||
      line.includes('"') ||
      !/^[-]?\d+$/.test(n) ||
      !Number.isSafeInteger(Number(n))
    )
      throw Error("Use a simple ID and an integer amount in cents on each line.");
    if (values.has(key)) throw Error("Duplicate ID · " + key);
    values.set(key, Number(n));
  }
  return values;
}

function compare(before: string, after: string) {
  try {
    const a = ledger(before),
      b = ledger(after);
    const changes = [];
    for (const id of new Set([...a.keys(), ...b.keys()])) {
      if (a.get(id) !== b.get(id))
        changes.push(id + " · " + (a.get(id) ?? "missing") + " → " + (b.get(id) ?? "missing"));
    }
    if (!changes.length) return "All records agree";
    const heading =
      changes.length === 1 ? "1 difference in cents" : changes.length + " differences in cents";
    return [
      heading,
      ...changes.slice(0, 12),
      ...(changes.length > 12 ? ["Showing first 12"] : []),
    ].join("\n");
  } catch (error) {
    return error instanceof Error ? error.message : "Check both CSV samples.";
  }
}

export function Csv() {
  const [before, setBefore] = useState("id,cents\nA,12000\nB,8000\nC,5000");
  const [after, setAfter] = useState("id,cents\nA,11600\nB,8400\nC,5000");
  return (
    <div className={styles.panel}>
      <div className={styles.editors}>
        {(["before", "after"] as const).map((key) => (
          <div key={key}>
            <label>
              {key === "before" ? "Before" : "After"}
              <textarea
                id={key}
                rows={5}
                spellCheck={false}
                maxLength={200000}
                value={key === "before" ? before : after}
                onChange={(e) => (key === "before" ? setBefore : setAfter)(e.target.value)}
              />
            </label>
            <a href={"/examples/reconcile/" + key + ".csv"} download>
              <Download size={14} />
              {key}.csv
            </a>
          </div>
        ))}
      </div>
      <output id="compare-out" aria-live="polite">
        {compare(before, after)}
      </output>
      <p>
        Use one currency, whole cents and unique, case-sensitive IDs. This editor accepts two
        columns without quotes. The downloads contain the original synthetic examples.
      </p>
    </div>
  );
}

function batches(count: number) {
  let flagged = 0,
    byId = 0;
  const reference = Array.from({ length: 100 }, (_, i) => 10000 + i);
  for (let i = 0; i < 100; i++) {
    const sample = reference.slice();
    sample[i] += 400;
    if (i < count) sample[(i + 1) % 100] -= 400;
    if (sample.reduce((sum, x, j) => sum + x - reference[j], 0) !== 0) flagged++;
    if (sample.some((x, j) => x !== reference[j])) byId++;
  }
  return (
    "Of 100 defective batches\nTotals flagged " + flagged + " · Line comparisons flagged " + byId
  );
}

export function Migration() {
  const [count, setCount] = useState<number | null>(50);
  return (
    <div className={styles.panel}>
      <label>
        Balanced batches out of 100
        <input
          id="balanced"
          type="number"
          defaultValue="50"
          min={0}
          max={100}
          step={1}
          required
          onChange={({ target }) => setCount(target.validity.valid ? target.valueAsNumber : null)}
        />
      </label>
      <output id="benchmark-out" aria-live="polite">
        {count === null ? "Enter a whole number from 0 to 100." : batches(count)}
      </output>
      <a href="/examples/reconcile/check.py" download>
        <Download size={16} />
        Download the Python checker (CC0)
      </a>
      <p>
        Run <code>python3 check.py</code> for the 50/50 example or{" "}
        <code>python3 check.py before.csv after.csv</code> for the files above. This standalone
        checker returns 0 for a match and 1 for differences or invalid input.
      </p>
    </div>
  );
}
