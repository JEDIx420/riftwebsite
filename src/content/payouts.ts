// Fabricated examples from Studio practice imports 3 and 1. All figures are
// minor units. Only the ledger amount on B103 differs between the two exports.
const rows = [
  { id: "B101", currency: "USD", net: 16000, deposits: [10000, 6000], ledger: 16400, fee: 400 },
  { id: "B102", currency: "USD", net: 9850, deposits: [9850], ledger: 10000, fee: 150 },
  { id: "B103", currency: "USD", net: 4900, deposits: [4900], ledger: 4900, fee: 100 },
  { id: "B104", currency: "USD", net: 2500, deposits: [2500], ledger: 2500, fee: 0 },
  { id: "B105", currency: "USD", net: 2500, deposits: [2500], ledger: 2500, fee: 0 },
  { id: "B106", currency: "EUR", net: -1200, deposits: [-1200], ledger: -1200, fee: 0 },
] as const;

export function payoutExample(second = false) {
  return rows.map(row => {
    const bank = row.deposits.reduce<number>((total, part) => total + part, 0);
    const ledger = second && row.id === "B103" ? 5000 : row.ledger;
    const predicted = row.net + row.fee;
    const matched = ledger === bank && row.net === bank;
    const fits = predicted === ledger && row.net === bank;
    return { ...row, ledger, bank, predicted, matched, fits };
  });
}

export function money(value: number, currency = "USD") {
  return (value < 0 ? "−" : "") + (currency === "USD" ? "$" : "€") + (Math.abs(value) / 100).toFixed(2);
}
export const payoutGuide = "/insights/reconcile-payouts-to-bank-deposits/";
