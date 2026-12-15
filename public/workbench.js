"use strict";
const el = (id) => document.getElementById(id),
  val = (id) => el(id).value,
  num = (id) => Number(val(id)),
  fmt = (x) => x.toLocaleString("en-US", { maximumFractionDigits: 2 }),
  money = (x) => "$" + fmt(x);
function live(id, calc) {
  const box = el(id);
  function update() {
    const bad = box.querySelector(":invalid");
    el(id + "-out").textContent = bad
      ? "Check " + bad.parentElement.firstChild.textContent + " · " + bad.validationMessage
      : calc();
  }
  box.addEventListener("input", update);
  update();
  return update;
}
live("simulate", () => {
  const n = num("shift");
  return (
    "A · " +
    money(120 - n) +
    "   B · " +
    money(80 + n) +
    "   C · $50\nTotal $250 · Absolute differences " +
    money(2 * n) +
    "\n" +
    (n ? "Two changed lines. A total check passes." : "All three lines agree.")
  );
});
function ledger(id) {
  const rows = val(id).trim().split(/\r?\n/);
  if (rows.shift() !== "id,cents" || !rows.length) throw Error("Use id,cents and at least one row.");
  const values = new Map();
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
live("compare", () => {
  try {
    const a = ledger("before"),
      b = ledger("after");
    const diff = [];
    for (const k of new Set([...a.keys(), ...b.keys()]))
      if (a.get(k) !== b.get(k))
        diff.push(k + " · " + (a.get(k) ?? "missing") + " → " + (b.get(k) ?? "missing"));
    return diff.length
      ? diff.length +
          " differences in cents\n" +
          diff.slice(0, 12).join("\n") +
          (diff.length > 12 ? "\nShowing first 12" : "")
      : "All records agree";
  } catch (e) {
    return e.message;
  }
});
live("benchmark", () => {
  let flagged = 0,
    byId = 0;
  const count = num("balanced");
  const reference = Array.from({ length: 100 }, (_, i) => 10000 + i);
  for (let i = 0; i < 100; i++) {
    const sample = reference.slice();
    sample[i] += 400;
    if (i < count) sample[(i + 1) % 100] -= 400;
    if (sample.reduce((sum, x, j) => sum + x - reference[j], 0) !== 0) flagged++;
    if (sample.some((x, j) => x !== reference[j])) byId++;
  }
  return "Of 100 defective batches\nTotals flagged " + flagged + " · Line comparisons flagged " + byId;
});
