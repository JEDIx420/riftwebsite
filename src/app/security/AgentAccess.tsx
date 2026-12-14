"use client";

import { useState } from "react";
import { ArrowDown, Check, CircleAlert, LockKeyhole, Sparkles } from "lucide-react";
import { Mark } from "@/components/Brand";
import { useCases } from "@/content/useCases";
import styles from "./security.module.css";

const modes = [
  { label: "No AI", text: "Nothing shared. Your team can review the comparison directly." },
  { label: "Summary", text: "Rift checked 3 orders. Two prices match and one needs review." },
  {
    label: "One exception",
    text: "Order 103 shows $490.00 against an expected $49.00. The difference is $441.00.",
  },
];
const orders = useCases.find((item) => item.slug === "data-engineering")!.rows;

export function AgentAccess() {
  const [scope, setScope] = useState(1);
  return (
    <section className={"wrap section " + styles.split} id="agent-access">
      <div>
        <h2 className="heading">
          What can the <em>AI see?</em>
        </h2>
        <p className="lead">
          Rift can compare records without AI. If you connect an agent, your integration chooses
          what to share. Try changing its access in this sample migration.
        </p>
        <fieldset className={styles.options}>
          <legend>Share with the agent</legend>
          {modes.map(({ label }, index) => (
            <label key={label}>
              <input
                type="radio"
                name="access"
                checked={scope === index}
                onChange={() => setScope(index)}
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className={styles.example} data-reveal>
        <div className={styles.ledger}>
          <h3>
            <Mark /> Migration report
          </h3>
          <table>
            <thead>
              <tr>
                <th scope="col">Record</th>
                <th scope="col">Expected</th>
                <th scope="col">Imported</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(([id, , value, expected]) => (
                <tr
                  key={id}
                  className={value !== expected && scope === 2 ? styles.selected : undefined}
                >
                  <th scope="row">{id}</th>
                  <td>{expected}</td>
                  <td>
                    {value}
                    {value === expected ? (
                      <Check aria-hidden="true" size={16} color="#007459" />
                    ) : (
                      <CircleAlert aria-hidden="true" size={16} color="#ad530b" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div aria-hidden="true" className={styles.connector}>
          {scope ? <ArrowDown size={19} /> : <LockKeyhole size={16} />}
        </div>
        <div className={styles.preview} aria-live="polite" aria-atomic="true">
          <h3>
            <Sparkles size={18} aria-hidden="true" /> Agent input
          </h3>
          <p key={scope}>{modes[scope].text}</p>
        </div>
      </div>
    </section>
  );
}
