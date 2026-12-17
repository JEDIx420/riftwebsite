"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, CircleAlert, FileText, LockKeyhole } from "lucide-react";
import { Mark } from "@/components/Brand";
import { useCases } from "@/content/useCases";
import lines from "../../../public/examples/usage/lines.json";
import styles from "./security.module.css";

const alerts = [
  {
    label: "No details",
    text: "Nothing shared. The report stays with the team running the check.",
  },
  { label: "Summary", text: "3 lines checked. Two customer IDs differ. Hold the file for review." },
  {
    label: "One exception",
    text: "Line 103 differs in tenant_id. Check the original files for the customer IDs.",
  },
];

const agentModes = [
  { label: "No AI", text: "Nothing shared. Your team can review the comparison directly." },
  { label: "Summary", text: "Rift checked 3 orders. Two prices match and one needs review." },
  {
    label: "One exception",
    text: "Order 103 shows $490.00 against an expected $49.00. The difference is $441.00.",
  },
];
const orders = useCases
  .find((item) => item.slug === "data-engineering")!
  .rows.map(([id, source, value, expected]) => [id, expected ?? source, value]);
const usage = lines.map(({ line_id, approved, staged }) => [line_id, approved, staged]);

export function ReportAccess({ agent = false }: { agent?: boolean }) {
  const modes = agent ? agentModes : alerts;
  const rows = agent ? orders : usage;
  const [scope, setScope] = useState(1);
  return (
    <section
      className={"wrap section " + styles.split}
      id={agent ? "agent-access" : "report-access"}
    >
      <div>
        {agent ? (
          <>
            <h2 className="heading">
              What could an <em>agent see?</em>
            </h2>
            <p className="lead">
              Rift can compare records without AI. In this research example, your integration
              chooses what to share with a local model after a migration. Try each level of detail.
            </p>
          </>
        ) : (
          <>
            <h2 className="heading">
              What should a <em>reviewer see?</em>
            </h2>
            <p className="lead">
              In this billing example, the customer IDs stay in the local files. The report lists
              the affected line IDs and the field that changed. Preview what your own alerting
              system could share with a reviewer.
            </p>
          </>
        )}
        <fieldset className={styles.options}>
          <legend>
            {agent ? "Share with the agent" : "Details to include in the example alert"}
          </legend>
          {modes.map(({ label }, index) => (
            <label key={label}>
              <input
                type="radio"
                name={agent ? "agent-share" : "access"}
                checked={scope === index}
                onChange={() => setScope(index)}
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        {agent ? (
          <Link className="text-link" href="/benchmarks/#agents">
            See the agent research <ArrowRight size={18} />
          </Link>
        ) : (
          <Link className="text-link" href="/developers/#report">
            Inspect the sample report <ArrowRight size={18} />
          </Link>
        )}
      </div>
      <div className={styles.example} data-reveal>
        <div className={styles.ledger}>
          <h3>
            <Mark /> {agent ? "Migration report" : "Customer IDs in local files"}
          </h3>
          <table>
            <thead>
              <tr>
                <th scope="col">{agent ? "Record" : "Line"}</th>
                <th scope="col">{agent ? "Expected" : "Approved"}</th>
                <th scope="col">{agent ? "Imported" : "Staged"}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([line_id, approved, staged]) => (
                <tr
                  key={line_id}
                  className={
                    (line_id === 103 || line_id === "Order 103") && scope === 2
                      ? styles.selected
                      : undefined
                  }
                >
                  <th scope="row">{line_id}</th>
                  <td>{approved}</td>
                  <td>
                    {staged}
                    {staged === approved ? (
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
            <FileText size={18} aria-hidden="true" /> {agent ? "Agent input" : "Example alert"}
          </h3>
          <p key={scope}>{modes[scope].text}</p>
        </div>
      </div>
    </section>
  );
}
