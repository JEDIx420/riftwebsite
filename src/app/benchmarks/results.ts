// Medians of rounds 1–4 in experiments/billion/measurements.json at aaa0fe8a.
// Both workflows save reusable results. The standalone SQL controls do not.
export const measurements = [
  {
    title: "Full comparison",
    rows: [
      ["Elapsed time", "3.263 s", "3.367 s"],
      ["CPU time", "15.68 s", "31.145 s"],
      ["Peak memory", "103.6 MiB", "126.6 MiB"],
    ],
    note: "Rift used 49.7% less CPU time. Standalone DuckDB SQL finished slightly faster at 3.111 seconds, without saving results for reuse.",
  },
  {
    title: "One file changed",
    rows: [
      ["Elapsed time", "303 ms", "488 ms"],
      ["CPU time", "2.42 s", "2.585 s"],
      ["Peak memory", "81.1 MiB", "35.2 MiB"],
    ],
    note: "Rift finished the recheck sooner. The DuckDB pipeline used less peak memory. Both read all 300 files and recomputed one group.",
  },
] as const;
