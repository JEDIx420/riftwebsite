"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import data from "../../public/examples/settlement-evidence.json";
import styles from "./finance.module.css";
import "../../public/desk/sample.css";

export function Settlement({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;
    if (!document.querySelector("script[data-rift-desk]")) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "/desk/sample.mjs";
      script.dataset.riftDesk = "1";
      script.onerror = () => {
        document
          .querySelectorAll("rift-settlement")
          .forEach(
            (el) =>
              (el.textContent =
                "Sample unavailable. Reload the page to retry."),
          );
      };
      document.head.append(script);
    }
    const demo = document.createElement("rift-settlement");
    if (compact) demo.setAttribute("compact", "");
    demo.textContent = "Loading settlement review…";
    host.replaceChildren(demo);
    return () => demo.remove();
  }, [compact]);
  return (
    <div className={compact ? styles.mini : styles.sample} ref={ref}>
      <p>
        Two fees differ by $2.50 in opposite directions. Enable JavaScript to
        inspect the sample.
      </p>
    </div>
  );
}

const labels = ["Rule", "Evidence", "Exceptions"];
const n = (x: number) => x.toLocaleString("en-US");
export function Receipts() {
  const [choice, set] = useState(0),
    [page, move] = useState(0);
  const { groups } = data.receipts;
  const [vendor, filter] = useState("all");
  const selected = groups.filter(
    (x) => vendor === "all" || x.vendor === Number(vendor),
  );
  return (
    <div className={styles.study}>
      <div className={styles.top}>
        <span>10,000,000 receipts</span>
        <ArrowRight size={16} aria-hidden />
        <strong>2,050,843 differences</strong>
      </div>
      <div className={styles.strip} aria-hidden>
        <i />
      </div>
      <div className={styles.parts}>
        <span>
          <b>1,998,283</b> Exact fits
        </span>
        <span>
          <b>52,560</b> Still open
        </span>
      </div>
      <div
        className={styles.tabs}
        role="group"
        aria-label="Inspect receipt evidence"
      >
        {labels.map((k, i) => (
          <button
            type="button"
            key={k}
            aria-pressed={i === choice}
            onClick={() => set(i)}
          >
            {k}
          </button>
        ))}
      </div>
      <div className={styles.readout}>
        {choice === 0 ? (
          <>
            <h3>Were some charges counted twice?</h3>
            <p>
              For vendor 1, Rift reproduced the reported total by excluding the
              state congestion surcharge, airport fee and central business
              district fee from the sum of the listed charges.
            </p>
            <p>
              Receipt 200000012 adds up to <strong>$15.05</strong>. Including
              two separately listed charges of $2.50 and $0.75 gives $18.30.
            </p>
          </>
        ) : choice === 1 ? (
          <>
            <h3>Every complete receipt checked</h3>
            <p>
              Of 10 million receipts, 3,965 were incomplete. Of the rest,
              7,945,192 already balanced. The proposed rule preserved every one
              of those matches.
            </p>
            <p>
              Independent SQL checked all 10 million classifications, including
              incomplete rows. It found zero disagreements.
            </p>
          </>
        ) : (
          <>
            <label>
              Vendor code{" "}
              <select
                aria-label="Filter residual groups"
                value={vendor}
                onChange={(e) => {
                  filter(e.target.value);
                  move(0);
                }}
              >
                <option value="all">All vendors</option>
                {[...new Set(groups.map((g) => g.vendor))].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <p>
              {selected.length} groups by absolute difference. Amount per
              receipt in USD.
            </p>
            <table>
              <thead>
                <tr>
                  {["Vendor", "Pay code", "Gap", "Count"].map((s) => (
                    <th key={s} scope="col">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selected.slice(page, page + 4).map((g) => (
                  <tr key={g.position}>
                    <td>{g.vendor}</td>
                    <td>{g.payment}</td>
                    <td>
                      {g.delta > 0 ? "+" : ""}
                      {(g.delta / 100).toFixed(2)}
                    </td>
                    <td>{n(g.count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={styles.pager}>
              <button onClick={() => move(page - 4)} disabled={!page}>
                Previous
              </button>
              <span aria-live="polite">
                {page + 1}–{Math.min(page + 4, selected.length)} of{" "}
                {selected.length}
              </span>
              <button
                disabled={page + 4 >= selected.length}
                onClick={() => move(page + 4)}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const fields = [
  ["checks", "Settlements per month", "1"],
  ["before", "Current minutes per settlement", "0.1"],
  ["after", "Measured minutes with Rift", "0.1"],
  ["labour", "Hourly labour cost ($)", "0.01"],
  ["licence", "Monthly licence cost ($)", "0.01"],
  ["other", "Monthly infrastructure and other costs ($)", "0.01"],
] as const;
export function Roi() {
  const [values, update] = useState<Record<string, string>>({});
  const [checks, before, after, labour, licence, other] = fields.map(([key]) =>
    Number(values[key]),
  );
  const ready = fields.every(([key], i) => {
    const s = values[key] || "";
    return (i === 0 ? /^[1-9]\d{0,6}$/ : /^\d{1,7}(?:\.\d{1,2})?$/).test(s);
  });
  const hours = (checks * (before - after)) / 60,
    cost = licence + other,
    net = hours * labour - cost;
  const money = (v: number) =>
    v.toLocaleString("en-US", { style: "currency", currency: "USD" });
  return (
    <div className={styles.calculator}>
      <div>
        {fields.map(([key, label]) => (
          <label key={key}>
            {label}
            <input
              autoComplete="off"
              inputMode={key === "checks" ? "numeric" : "decimal"}
              placeholder="Enter value"
              maxLength={10}
              onChange={(e) => update({ ...values, [key]: e.target.value })}
              value={values[key] || ""}
            />
          </label>
        ))}
      </div>
      <section aria-live="polite">
        {ready ? (
          <>
            <b>{money(net)} / month</b>
            <p>
              {Math.abs(hours).toFixed(2)} hours {hours < 0 ? "added" : "freed"}{" "}
              · {money(hours * labour)} in time value less {money(cost)} in
              costs.
            </p>
            <p>
              {cost > 0
                ? "Return on monthly cost " +
                  ((100 * net) / cost).toFixed(1) +
                  "%"
                : "Return percentage needs a nonzero cost."}{" "}
              Time value may not reduce payroll.
            </p>
          </>
        ) : (
          <p>
            Use a positive whole number of settlements. Enter all six values in
            USD and minutes, with up to two decimal places. Enter 0 for costs
            that do not apply.
          </p>
        )}
      </section>
      <button type="button" onClick={() => update({})}>
        Clear calculator
      </button>
    </div>
  );
}
