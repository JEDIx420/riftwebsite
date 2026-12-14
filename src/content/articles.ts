export const articles = [
  {
    slug: "pgds-automated-divergence-investigation",
    category: "Agentic reconciliation",
    title: "When can an agent explain a difference?",
    intro:
      "In a test with 251 daily Treasury records, Rift found 126 differences. Two rules accounted for 125 of them. One record still needed a person.",
    sections: [
      [
        "Give the agent a specific question",
        "Suppose a report suddenly shows much larger amounts. An agent suggests that a new export uses cents instead of dollars. A handful of examples might look convincing. The real question is whether that conversion fits the entire report.",
      ],
      [
        "Try to disprove the idea",
        "Rift can look for candidate rules and check them independently. A rule should account for the changed amounts while leaving correct records alone. If it would also change records that already match, that’s a reason to reject it.",
      ],
      [
        "See what the rule leaves behind",
        "For the Treasury simulation we deliberately changed a copy of public data, mixing two numerical patterns with one inserted row. The two patterns explained the value changes. They couldn’t explain why an extra record appeared.",
      ],
      [
        "Hand off the remaining question",
        "A reviewer can now inspect the extra row and confirm whether the patterns reflect intended business rules. Establishing that a rule fits the data is only one part of confirming the reason for a change.",
      ],
    ],
    link: "/benchmarks/#accuracy",
    action: "See the independent check",
  },
  {
    slug: "why-rust-cli-beats-dashboards-for-etl-verification",
    category: "Data pipelines",
    title: "Every row arrived. Is the price right?",
    intro:
      "A migration can finish on time, preserve every order and still turn a $49 purchase into a $490 charge.",
    sections: [
      [
        "Start with an order ID",
        "The old system records 4,900 cents for order 103. The new system stores dollars. Looking only at a successful pipeline run or a row count would tell you very little about the conversion.",
      ],
      [
        "Write down what should change",
        "The intended rule is simple. Divide the amount in cents by 100. Convert the expected values using that rule and compare them with the actual prices, paired by order ID. A converted value of $490 differs from the expected price by $441.",
      ],
      [
        "Decide what happens next",
        "A scheduled comparison can let a clean run proceed, pause on unexpected differences or stop if the comparison itself fails. Send the affected order and both prices to the team that owns the conversion. Recheck after a fix before releasing the new report.",
      ],
    ],
    link: "/solutions/data-engineering/",
    action: "Try the price comparison",
  },
  {
    slug: "deterministic-reconciliation-at-scale",
    category: "Performance",
    title: "How much memory do five million rows need?",
    intro:
      "We compared two files with five million rows each on a laptop. The question was whether we could keep memory use predictable as the files grew.",
    sections: [
      [
        "Work in smaller batches",
        "Keeping an entire file in memory makes it easy to find matching rows, but the working set can grow quickly. Rift can instead sort batches, save them temporarily on disk and bring the ordered rows together as it compares them.",
      ],
      [
        "Measure the whole process",
        "In the October tests, the sorting budget was 64 MB. Reading files and producing a report also take memory. The five-million-row runs peaked at about 96 to 100 MB for CSV and Parquet, with a median of 8.80 seconds for the Parquet comparison.",
      ],
      [
        "Choose a test that resembles your work",
        "The number of differences matters too. A separate test that buffered 10,000 differences for a JSON report reached 126.7 MB. For an evaluation, include a messy day as well as a clean day and measure the entire run.",
      ],
    ],
    link: "/benchmarks/#memory",
    action: "Compare the measurements",
  },
];
