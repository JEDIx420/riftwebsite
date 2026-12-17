"use client";

import { useState } from "react";
import { Braces, FileJson, Terminal } from "lucide-react";
import original from "../../../public/examples/manifest/exports.json";
import updated from "../../../public/examples/manifest/updated.json";
import first from "../../../public/examples/manifest/first.json";
import repeat from "../../../public/examples/manifest/repeat.json";
import changed from "../../../public/examples/manifest/changed.json";
import { CopyButton } from "./Walkthrough";
import styles from "./guide.module.css";

const runs = [
  {
    name: "First run",
    file: "exports.json",
    report: first,
    output: "first.json",
    detail: "All six lines match. Rift saves the results for two independent groups of line IDs.",
  },
  {
    name: "No changes",
    file: "exports.json",
    report: repeat,
    output: "repeat.json",
    detail:
      "Rift reads all four files again. Both groups are unchanged, so it skips every row comparison.",
  },
  {
    name: "One change",
    file: "updated.json",
    report: changed,
    output: "changed.json",
    detail:
      "Line 202 changed from $49 to $490. Rift compares three rows per side and reuses the other group.",
  },
];

const flags = "--state ./exports.state --max-diffs 10 --non-interactive";

export function ManifestRuns() {
  const [active, setActive] = useState(0);
  const { file, report, output, detail } = runs[active];
  const { work, result } = report;
  const { modified, deleted, inserted } = result.summary;
  const differences = modified + deleted + inserted;
  const command = `rift compare-manifest ${file} ${flags}`;
  return (
    <div className={styles.terminal}>
      <div className={styles.bar}>
        <span>
          <Terminal size={17} /> Rift CLI
        </span>
        <CopyButton key={active} value={command} label="Copy manifest command" />
      </div>
      <div className={styles.options} role="group" aria-label="Recorded CLI runs">
        {runs.map(({ name }, index) => (
          <button
            type="button"
            key={name}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <pre className={styles.command}>
        <code>
          <span aria-hidden="true">$ </span>
          <b>rift compare-manifest</b> {file} {"\\\n  "}
          <i>--state</i> ./exports.state {"\\\n  "}
          <i>--max-diffs</i> 10 <i>--non-interactive</i>
        </code>
      </pre>
      <div className={styles.preview}>
        <table>
          <caption>Recorded results on six sample lines</caption>
          <thead>
            <tr>
              <th scope="col">Files read</th>
              <th scope="col">Rows compared per side</th>
              <th scope="col">Differences</th>
            </tr>
          </thead>
          <tbody key={active}>
            <tr>
              <td>{work.source_files + work.target_files}</td>
              <td>{work.checked_source}</td>
              <td className={differences ? styles.changed : styles.match}>{differences}</td>
            </tr>
          </tbody>
        </table>
        <div role="status" aria-atomic="true" className={styles.status}>
          <strong>
            {work.reused} of {work.reused + work.compared} groups reused · Exit{" "}
            {differences ? 1 : 0}
          </strong>
          <p>{detail}</p>
        </div>
        <a href={`/examples/manifest/${output}`} className="text-link">
          <FileJson size={16} /> Open run JSON
        </a>
      </div>
    </div>
  );
}

export function ManifestFile() {
  const [replacement, setReplacement] = useState(false);
  const file = replacement ? "updated.json" : "exports.json";
  const json = JSON.stringify(replacement ? updated : original, null, 2);

  return (
    <div className={styles.report}>
      <div className={styles.options} role="group" aria-label="Sample manifests">
        <button type="button" aria-pressed={!replacement} onClick={() => setReplacement(false)}>
          exports.json
        </button>
        <button type="button" aria-pressed={replacement} onClick={() => setReplacement(true)}>
          updated.json
        </button>
      </div>
      <pre key={file}>
        <code>{json}</code>
      </pre>
      <p aria-live="polite">
        {replacement
          ? "Only the second target file changes. Keep the same state path to reuse the first group."
          : "Each path starts in the manifest folder. The source and target can have different numbers of files."}
      </p>
      <div className={styles.bar}>
        <a href={`/examples/manifest/${file}`} className="text-link" download>
          <Braces size={16} /> {file}
        </a>
        <CopyButton key={file} value={json} label="Copy manifest JSON" />
      </div>
    </div>
  );
}

const pipeline = `import json
import subprocess
import sys

args = """rift compare-manifest updated.json
${flags.replaceAll(" --", "\n--")}""".split()
run = subprocess.run(args, capture_output=True,
                     text=True)

if run.returncode in (0, 1):
    report = json.loads(run.stdout)
    print(report["result"]["summary"])
    print(report["work"]["reused"])
else:
    print(run.stderr, file=sys.stderr)

raise SystemExit(run.returncode)`;

export function Pipeline() {
  return (
    <div className={styles.report}>
      <div className={styles.bar}>
        <span>
          <Terminal size={16} /> Python 3
        </span>
        <CopyButton value={pipeline} label="Copy pipeline" />
      </div>
      <pre>
        <code>{pipeline}</code>
      </pre>
      <p>
        Run this in the sample folder after the first check. It prints the totals and the number of
        reused groups, then returns exit code 1 for the changed price.
      </p>
    </div>
  );
}
