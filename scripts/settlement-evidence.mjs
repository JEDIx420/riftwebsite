// Explicit public aggregates only. Never copy a private journal or a rule engine.
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";
const read = (p) => readFileSync(join(process.argv[2] || "../rift", p), "utf8");
const receipt = JSON.parse(
  read("experiments/receipt_review/evidence/receipts.json"),
).find((t) => t.size === 10000000);
const groups = receipt.report.groups
  .filter((row) => row[0] === 2)
  .map(([, vendor, payment, delta, , count, gross, position]) => ({
    vendor,
    payment,
    delta,
    count,
    gross,
    position,
  }))
  .sort((a, b) => b.gross - a.gross);
const bill = JSON.parse(
  read("experiments/billion/wide/summary.json").replace(
    /("(?:first_counterexample|id)":\s*)(\d{16,})/g,
    '$1"$2"',
  ),
);
const days = JSON.parse(read("docs/product/settlements/olist.json"));
const oracle = JSON.parse(
  read("docs/product/settlements/payout-oracle.json"),
).checks;
const sum = (rows, key) => rows.reduce((s, r) => s + Number(r[key]), 0);
const dayStats = days.map(
  ({ day, payments, matching, modified, deleted, inserted }) => ({
    day,
    payments,
    matching,
    modified,
    deleted,
    inserted,
  }),
);
assert.equal(groups.length, 57);
assert.equal(sum(groups, "count"), 52560);
assert.equal(sum(groups, "gross"), 10274159);
assert.equal(receipt.raw_audit.disagreements, "0");
assert.equal(
  +receipt.raw_audit.exact_fits + sum(groups, "count"),
  receipt.discrepancies,
);
assert.equal(bill.result.first_counterexample, "2772222353459863122");
assert.equal(sum(days, "payments"), 2849);
assert.equal(
  sum(days, "modified") + sum(days, "deleted") + sum(days, "inserted"),
  42,
);
assert.equal(sum(oracle, "held"), 25);
assert.equal(sum(oracle, "groups"), 1432);
// Publish only daily counts and synthetic ledger differences. No event
// payloads, provider responses, operator questions or private source IDs.
const checks = read("docs/product/settlements/connected/checks.txt");
const runs = [...checks.matchAll(/BRL (2018-05-\d{2}) rows (\d+) net (\d+) corrected (false|true) ledger (\d+) exceptions (\d+)/g)];
assert.equal(runs.length, 10);
const feeStudy = runs.filter(row => row[4] === "false").map(([, date, payments, net, , ledger, exceptions]) => {
  const corrected = runs.find(row => row[1] === date && row[4] === "true");
  assert.ok(corrected);
  assert.deepEqual([corrected[2], corrected[3], corrected[5], corrected[6]], [payments, net, net, "0"]);
  assert.equal(exceptions, "2");
  assert.ok(+ledger > +net);
  return { date, payments: +payments, excessCentavos: +ledger - +net, exceptions: +exceptions, after: +corrected[6] };
});
assert.equal(new Set(feeStudy.map(row => row.date)).size, 5);
assert.equal(sum(feeStudy, "payments"), 1622);
assert.equal(sum(feeStudy, "exceptions"), 10);
assert.match(checks, /test connections::tests::connected_olist_days_and_legitimate_repairs \.\.\. BRL/);
const evidence = {
  feeStudy: {
    description: "Five simulated settlement days using Olist payment amounts. Three payouts each day, with fees omitted from two ledger postings. Excess amounts are in BRL centavos. The after column counts exceptions after replacing the ledger with a corrected export. The cloud planner was simulated.",
    days: feeStudy,
  },
  receipts: {
    description:
      "NYC taxi records. Totals compared with sums of separately listed charges. For vendor 1, exclude congestion surcharge, airport fee and CBD fee. Residual delta is reported minus itemized, in cents. Gross is absolute difference in cents. Positions identify examples in the study, not passenger or charge IDs.",
    audit: receipt.raw_audit,
    discrepancies: receipt.discrepancies,
    groups,
  },
  wide: {
    description:
      "Controlled changes on prepared NYC trip pairs. Active comparison time excludes preparation and download. DuckDB received the rule in advance.",
    months: bill.raw_months,
    files: bill.nfiles,
    rift: bill.rift,
    duckdb: bill.duckdb,
    result: bill.result,
  },
  orders: {
    description:
      "Olist payment and item totals on five selected dates. Differences under this rule do not establish a loss.",
    days: dayStats,
  },
  payouts: {
    description:
      "Separate simulation with the same receipt amounts, constructed deposits, fees and ledger entries. Four variations of 358 batches. Each group checked against a separate SQL result.",
    checks: oracle.map(({ day, variant, groups, held }) => ({
      day,
      variant,
      groups,
      held,
    })),
  },
};
const data = JSON.stringify(evidence, null, 2) + "\n";
const dest = "public/examples/settlement-evidence.json";
if (process.argv.includes("--check"))
  assert.equal(data, readFileSync(dest, "utf8"));
else writeFileSync(dest, data);
console.log(
  "Verified published aggregates against settlement, receipt, billion-row and order studies.",
);
