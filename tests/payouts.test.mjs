import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { payoutExample, money } from "../src/content/payouts.ts";

test("two synthetic exports keep separate currencies and the protected $49 match", () => {
  for (const alternate of [false, true]) {
    const rows = payoutExample(alternate);
    assert.equal(rows.length, 6);
    assert.equal(new Set(rows.map(row => row.id)).size, 6);
    const usd = rows.filter(r => r.currency === "USD");
    const total = key => usd.reduce((sum, row) => sum + row[key], 0);
    assert.deepEqual([total("net"), total("bank"), total("ledger")], [35750, 35750, alternate ? 36400 : 36300]);
    assert.deepEqual(rows.filter(r => r.matched && !r.fits).map(r => r.id), alternate ? [] : ["B103"]);
    assert.deepEqual(rows.filter(r => !r.matched && r.fits).map(r => r.id), alternate ? ["B101", "B102", "B103"] : ["B101", "B102"]);
    assert.equal(rows[2].predicted, 5000);
    assert.equal(money(rows[5].bank, rows[5].currency), "−€12.00");
  }
});

test("the split payout download reproduces B101 from two receipts and two deposits", async () => {
  const csv = await readFile(new URL("../public/examples/split-payout.csv", import.meta.url), "utf8");
  const rows = csv.trim().split(/\r?\n/).slice(1).map(line => line.split(","));
  const cents = s => Number(s.replace(".", ""));
  assert.equal(rows.length, 5);
  assert.ok(rows.every(r => r.length === 10 && r[2] === "B101" && r[4] === "USD"));
  const [batch] = payoutExample();
  const payments = rows.filter(r => r[0] === "processor");
  for (const r of payments) {
    const [gross, fee, refund, reversal, net] = r.slice(5).map(cents);
    assert.equal(gross - fee - refund - reversal, net);
  }
  assert.equal(payments.reduce((sum, r) => sum + cents(r[9]), 0), batch.net);
  assert.equal(payments.reduce((sum, r) => sum + cents(r[6]), 0), batch.fee);
  assert.deepEqual(rows.filter(r => r[0] === "bank").map(r => cents(r[9])), batch.deposits);
  assert.equal(cents(rows.find(r => r[0] === "ledger")[9]), batch.ledger);
});
