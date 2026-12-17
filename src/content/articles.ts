// Source experiments in the Rift checkout, in reading order:
// billion/{README.md,measurements.json,checks.json} at aaa0fe8a
// parquet_release/evidence/{controls.json,customer-*.json,frontier/regression/runs.json}
// billion/shuffled/{measurements,layout}.json, industry_data_models/REPORT.md,
// billing_migration_pilot/REPORT.md and docs/validation/2026-10-29-honest-validation.
export const flagshipSlug = "billion-records-on-a-laptop";

export const articles = [
  {
    slug: "reconcile-payouts-to-bank-deposits",
    category: "Payment operations",
    title: "How to reconcile a processor payout split across two bank deposits",
    intro: "A $160 payout arrives as two deposits. Your ledger shows $164. Follow a simulated settlement from the processor report to the entries that need review.",
    sections: [
      [
        "1. Set the settlement window",
        "Take the processor file for 16 March and the bank statement that includes the following day’s deposits. Check the payout reference, currency and cutoff before comparing totals. Both deposits here carry batch reference B101. If your bank omits the reference, get the remittance details before assigning deposits by amount alone.",
      ],
      [
        "2. Rebuild the processor’s net amount",
        "In the practice worksheet, T01 has $120 gross, a $3 fee and a $5 refund. That leaves $112. T02 has $54 gross, a $1 fee and a $5 reversal. That leaves $48. Across this batch the $174 gross less $4 in fees, $5 in refunds and $5 in reversals gives a $160 payout. Check how your provider signs deductions before subtracting them.",
      ],
      [
        "3. Match both bank lines once",
        "Deposits D01 and D02 show $100 and $60. Together they match the $160 net for B101. Mark both references as used for this batch. Neither deposit alone represents the full payment. Keep other currencies and settlement windows separate.",
      ],
      [
        "4. Investigate the $4 ledger difference",
        "Ledger line L01 shows $164. The difference equals the two fees. Check whether the fees appear in a separate account or should have reduced this entry. A fee-sized gap gives you a question to ask. It cannot tell you how your team intended to book fees.",
      ],
      [
        "5. Check the rule on a payout that already balances",
        "In the full six-batch example, all three sources agree on $49 for B103. Adding back its $1 fee would predict $50. Keep that entry intact. Check the postings behind B101 and B102, request a corrected file if needed and have a separate reviewer verify the revised evidence before sign-off.",
      ],
    ],
    link: "/solutions/payments/",
    action: "Check all six batches",
  },
  {
    slug: flagshipSlug,
    category: "Large datasets",
    title: "We compared a billion records on a laptop. Here’s what we learned.",
    intro:
      "Rift found all 3,200 planted differences between two billion-row datasets. Then we replaced one file and measured how much of the first check we could reuse.",
    sections: [
      [
        "The expensive part can be the second check",
        "Imagine a billing run that finishes overnight. By morning your team has verified every charge. Then someone corrects a single file. Running the whole check again takes time on machines that may already be busy with the next job. Checking just the replacement means trusting that everything else stayed the same. We wanted to find out how much work we could safely skip.",
      ],
      [
        "Two billion records on one machine",
        "We made two sets of synthetic billing records with a billion rows each. Every row contained an ID, an account, a quantity and an amount. We changed 3,000 rows, removed 100 and added 100 others. The row count still matched. We kept a separate list of the changes so we could check each finding.",
      ],
      [
        "Why it fit on a laptop",
        "The raw values amounted to 64 GB. Our Apple M4 laptop had 16 GB of memory. The records were mostly in order and the numbers compressed well, so the 300 Parquet files occupied just 3.43 GB. Rift could work through groups of related files locally. We kept the filesystem cache warm for the measured runs.",
      ],
      [
        "What the clock missed",
        "Both Rift and a DuckDB pipeline found every planted difference and saved results for the next run. Their median times were close at 3.263 and 3.367 seconds. The bigger difference was how much time the processors spent working across all cores. Rift used 15.68 CPU seconds against 31.145 for DuckDB. On a shared machine, that could leave more capacity for other jobs. The effect on a cloud bill depends on how the provider charges for that capacity.",
        "comparison",
      ],
      [
        "One correction introduced two new errors",
        "We replaced one file, fixing 15 differences and introducing two. Rift read all 300 files again to check their contents. It reused the results for 99 of 100 groups and compared 10 million rows on each side. The revised report listed 3,187 differences in 303 milliseconds. We checked the answer with a fresh comparison and a separate SQL query. Both agreed.",
      ],
      [
        "When we’d choose SQL",
        "For a one-off comparison, standalone DuckDB SQL finished slightly faster at 3.111 seconds. It skipped the work of saving results for later. On the recheck, the DuckDB pipeline took 488 milliseconds but used less than half as much peak memory as Rift. If your system already knows exactly which group changed and you only need its findings, a focused query may be enough.",
      ],
      [
        "What to measure on your own data",
        "Start with a job that your team often repeats. Time a full run, then replace one file and check the updated answer against another full run. Record CPU time, peak memory and bytes read alongside elapsed time. A change to one file can still force a complete comparison if the IDs overlap across many files. On slower storage, simply reading the inputs again may dominate the cost.",
      ],
    ],
    link: "/benchmarks/#billion",
    action: "Explore the benchmark",
  },
  {
    slug: "customer-files-that-pass-totals",
    category: "Before delivery",
    title: "How can the total be right for the wrong customer?",
    intro:
      "All ten simulated usage files had the expected row count and total charge. Two contained records that belonged to another customer.",
    sections: [
      [
        "Follow one charge",
        "Take a line in a customer’s usage report and change only the customer and account IDs. The amount stays the same. Even a perfect check of the invoice total will miss the change. In our test, we swapped those IDs on 100 lines in each of two files.",
      ],
      [
        "Choose the reference before opening the export",
        "Start with records your team approved independently for that customer and billing period. If you recreate the reference by running the same faulty export job twice, the files can agree on the wrong account.",
      ],
      [
        "Match each line by ID",
        "For each customer, we compared ten million approved records with ten million lines in the finished Parquet file. We matched by line ID. Even when rows changed order, Rift could point to the exact lines where the customer and account IDs differed.",
      ],
      [
        "Decide which deliveries to hold",
        "Four files matched. Six needed review. Alongside the account swaps, Rift found charges that cancelled each other out, missing credits recorded as zero, replaced line IDs and usage assigned to the wrong meter. It identified all 800 planted differences in each of three runs.",
      ],
      [
        "Check the replacement",
        "Hold the affected files. Give the export owner the line IDs and fields that changed. After the fix, compare each replacement against the same approved records. Check the recipient and destination separately before sending.",
      ],
    ],
    link: "/benchmarks/#deliveries",
    action: "See all ten results",
  },
  {
    slug: "price-change-in-a-billion-shuffled-rows",
    category: "Pricing research",
    title: "One exception in a billion rows",
    intro:
      "In a separate experiment with shuffled billing records, a price change explained 15,625,000 differences. Here’s how we found the one error the sample missed.",
    sections: [
      [
        "Start with the line IDs",
        "We shuffled two exports independently, each with a billion rows. Only two IDs stayed in the same position. Comparing files from top to bottom would have paired almost every charge with the wrong record. Rift matched each line to its counterpart by ID.",
      ],
      [
        "Use a sample to propose a rule",
        "Rift examined 1,024 matched pairs and found a pattern. Whenever the quantity was seven, the amount went up by 125. That gave us a specific question to ask of every line in the export. Did the amount change by exactly 125 on those rows and stay the same everywhere else?",
      ],
      [
        "Look beyond the rows that fit",
        "In one test, all 15,625,000 qualifying rows followed the pattern. We also reduced the amount on an unrelated row by one. Checking every pair exposed ID 999,999,944. A separate SQL check given the rule in advance found the same ID.",
      ],
      [
        "Check what the rule would break",
        "In another test, we left one seven-unit charge unchanged. The rule explained every difference we’d planted, yet applying it to line 999,999,942 would have changed a charge that already matched. Rift rejected the rule.",
      ],
      [
        "Ask who approved the price",
        "A pattern can fit every record even when the export job used the wrong rate. Confirm the rate, eligible customers and effective date with the pricing owner. Use those approved terms to calculate the amounts you expect before releasing the file.",
      ],
    ],
    link: "/benchmarks/#shuffled",
    action: "Compare the four tests",
  },
  {
    slug: "pgds-automated-divergence-investigation",
    category: "Unexpected records",
    title: "What explains the extra row?",
    intro:
      "In a research test, two patterns explained 125 changes to amounts. One extra record still needed an explanation.",
    sections: [
      [
        "Separate changed amounts from new records",
        "We started with 251 daily reports from the US Treasury’s Bureau of the Fiscal Service. In a test copy we scaled some amounts, added a fixed amount to others and inserted one record. We kept a list of every change so we could check the result.",
      ],
      [
        "Account for the amounts",
        "An experimental version of Rift found two rules that explained all 125 changed values. Neither rule could explain why the export contained an extra row. An amount can change on an existing line. A new line needs a source of its own.",
      ],
      [
        "Trace the new ID",
        "For a customer usage file, look up the extra line in the approved records for that period. Check whether a retry gave an existing event a new ID or whether a late event arrived after approval. Ask the billing owner to resolve it before you change the reference.",
      ],
    ],
    link: "/benchmarks/#accuracy",
    action: "See the independent check",
  },
  {
    slug: "why-rust-cli-beats-dashboards-for-etl-verification",
    category: "Billing migrations",
    title: "Every order arrived. Is the price right?",
    intro:
      "A new billing system can export every order and still turn a $49 purchase into a $490 charge. Here’s how to check the conversion.",
    sections: [
      [
        "Write down the units",
        "Imagine order 103 carries a charge of 4,900 cents. The new system exports amounts in dollars. Get the approved conversion and rounding rules before comparing the files. Here, dividing by 100 gives an expected charge of $49.",
      ],
      [
        "Pair the lines",
        "For a single-line order, the order ID may be enough. If one order covers several charges, choose a stable ID for each line. If the migration replaced those IDs, ask for a verified mapping between the old and new ones before comparing prices.",
      ],
      [
        "Send the reviewer both prices",
        "The person investigating order 103 needs the original 4,900 cents, the expected $49 and the exported $490. With the $441 difference in view, they can check the conversion in the export job and rerun it. Compare the corrected file before delivery.",
      ],
    ],
    link: "/benchmarks/#migration",
    action: "See the migration tests",
  },
  {
    slug: "deterministic-reconciliation-at-scale",
    category: "Capacity planning",
    title: "How much memory does an export check need?",
    intro:
      "A memory limit on sorting covers only part of a reconciliation job. We measured the difference on two five-million-row files.",
    sections: [
      [
        "Count the work around the sort",
        "Rift can sort a large export in batches, write them to disk and merge the results. The sorting budget covers one part of the job. Reading the files and building the report also use memory.",
      ],
      [
        "Measure a complete run",
        "In an October test, we compared two generated Parquet files with five million rows each. Across five runs on an Apple M4, the median comparison took 8.80 seconds and median peak memory for the process was 99.6 MB.",
      ],
      [
        "Rehearse a day with lots of differences",
        "A separate test reached 126.7 MB while holding 10,000 findings for a JSON report. Try both a clean delivery and a file with many changed lines on the machine that will run the check. Measure memory, temporary disk space and time left before the delivery deadline.",
      ],
    ],
    link: "/benchmarks/#memory",
    action: "See the memory test",
  },
];
