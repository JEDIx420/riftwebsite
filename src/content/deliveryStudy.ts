// Recorded synthetic comparisons, experiments/parquet_release/evidence/customer-{0..9}.json
// in the Rift engine checkout. Each comparison used 10 million lines per file.
export const deliveryGroups = [
  {
    ids: "0–3",
    change: "Matched the approved rows",
    count: 0,
    customers: Array<string>(4).fill(
      "All 10 million lines match the approved file for this customer.",
    ),
  },
  {
    ids: "4, 5",
    change: "Wrong customer and account on 100 lines in each file",
    count: 100,
    customers: [
      "100 lines now name customer 5. Both the customer ID and account ID changed. The charges stayed the same.",
      "100 lines now name customer 4. Both the customer ID and account ID changed. The charges stayed the same.",
    ],
  },
  {
    ids: "6",
    change: "Equal and opposite changes to charges",
    count: 200,
    customers: [
      "200 charges changed. A dollar added to one line cancelled out a dollar taken from another.",
    ],
  },
  {
    ids: "7",
    change: "Blank credits recorded as zero",
    count: 100,
    customers: [
      "100 empty credit fields became zeros. A missing value and a confirmed zero have different meanings.",
    ],
  },
  {
    ids: "8",
    change: "100 line IDs removed and 100 new ones added",
    count: 200,
    customers: [
      "100 expected IDs disappeared and 100 new ones took their place. The number of rows stayed the same.",
    ],
  },
  {
    ids: "9",
    change: "Usage assigned to the wrong meter",
    count: 100,
    customers: ["100 readings moved to a different meter. Their charges stayed the same."],
  },
];

export const deliveries = deliveryGroups.flatMap(({ customers, count }) =>
  customers.map((detail) => ({ count, detail })),
);
export const differencesByCustomer = deliveries.map(({ count }) => count);
export const totalDifferences = differencesByCustomer.reduce((sum, count) => sum + count, 0);
