"use client";

import { useState } from "react";
import { Check, ScanLine } from "lucide-react";
import type { UseCase } from "@/content/useCases";
import styles from "./product.module.css";

const amount = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const parsePrice = (value: string) => Number(value.replace(/[$,]/g, ""));

export function RuleCheck({ rows }: Pick<UseCase, "rows">) {
  const [divisor, setDivisor] = useState(100);
  const checks = rows.map(([key, source, target]) => {
    const expected = parsePrice(source) / divisor;
    return { key, source, target, expected, match: expected === parsePrice(target) };
  });
  const matched = checks.filter((check) => check.match);
  const exceptions = checks.filter((check) => !check.match);
  const issue = exceptions[0];

  return (
    <div className={styles.lab} data-reveal>
      <div className={styles.choice}>
        <p id="rule-label">Test a conversion</p>
        <div role="group" aria-labelledby="rule-label">
          {[100, 10].map((factor) => (
            <button
              type="button"
              key={factor}
              aria-pressed={factor === divisor}
              aria-label={`Divide by ${factor}`}
              onClick={() => setDivisor(factor)}
            >
              ÷ {factor}
            </button>
          ))}
        </div>
      </div>
      <table>
        <caption>Sample billing export with approved cents divided by {divisor}</caption>
        <thead>
          <tr>
            <th scope="col">Order</th>
            <th scope="col">Cents</th>
            <th scope="col">By rule</th>
            <th scope="col">In file</th>
            <th scope="col">
              <span className="sr-only">Status</span>
            </th>
          </tr>
        </thead>
        <tbody key={divisor}>
          {checks.map(({ key, source, target, expected, match }) => (
            <tr key={key}>
              <th scope="row">{key.replace("Order ", "#")}</th>
              <td>{source}</td>
              <td>{amount.format(expected)}</td>
              <td>{target}</td>
              <td>
                {match ? (
                  <Check color="#8fead3" size={18} role="img" aria-label="Matches rule" />
                ) : (
                  <ScanLine color="#ffcf91" size={18} role="img" aria-label="Needs review" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.conclusion} role="status">
        <strong>
          {matched.length} of {rows.length} prices {matched.length === 1 ? "follows" : "follow"}{" "}
          this rule.
        </strong>
        <p>
          {exceptions.length === 1
            ? `${issue.key} is ${amount.format(parsePrice(issue.target) - issue.expected)} too high. Hold the file and check the conversion.`
            : "Only order 103 fits this rule. Applying it to all three orders would introduce two errors."}
        </p>
      </div>
    </div>
  );
}
