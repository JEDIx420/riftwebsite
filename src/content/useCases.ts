import usageLines from "../../public/examples/usage/lines.json";

export type UseCase = {
  slug: string;
  title: string;
  headline: string;
  summary: string;
  scenario: string;
  sourceLabel: string;
  targetLabel: string;
  rows: [record: string, source: string, target: string, expectedAfterRule?: string][];
  finding: string;
  nextStep: string;
  steps: { title: string; body: string }[];
};

// Illustrative records for the site walkthroughs, separate from the measured experiments.
export const priorityCases: UseCase[] = [
  {
    slug: "data-engineering",
    title: "Data migrations",
    headline: "Every order arrived. One price changed.",
    summary:
      "Verify a warehouse migration or a new data pipeline. Find missing orders, duplicate IDs and values that changed in transit.",
    scenario:
      "Your new warehouse has the right number of orders. One $49 sale now appears as $490 in the revenue report. How do you find that order among millions?",
    sourceLabel: "Old system · cents",
    targetLabel: "New system · dollars",
    rows: [
      ["Order 101", "1,250", "$12.50", "$12.50"],
      ["Order 102", "3,600", "$36.00", "$36.00"],
      ["Order 103", "4,900", "$490.00", "$49.00"],
    ],
    finding:
      "Order 103 shows $490.00 instead of $49.00. That single conversion adds $441 to reported sales.",
    nextStep:
      "Follow order 103 through the conversion step. Once the team fixes it, check the replacement data before switching reports.",
    steps: [
      {
        title: "Choose a common cutoff",
        body: "Compare the source records and the output of your ETL job for the same period. Keep a stable order ID so you can match rows in any order.",
      },
      {
        title: "Account for expected changes",
        body: "The old system stores cents. Divide by 100 to get the expected dollars, then use Rift to compare each price with the new warehouse output.",
      },
      {
        title: "Verify the next run",
        body: "If a file changes, Rift can check the file contents and reuse verified results for unaffected groups. Review any new discrepancies before switching over.",
      },
    ],
  },
  {
    slug: "billing",
    title: "Billing migrations",
    headline: "Catch a missing credit before customers do.",
    summary:
      "Test new prices and contract changes before switching billing systems. Find missing credits, duplicate charges and unbilled purchases.",
    scenario:
      "A new contract adds 25p to each purchase. A missing credit would overcharge the customer. A missing purchase would cost you revenue. Can you spot the error on this trial invoice?",
    sourceLabel: "Current invoice",
    targetLabel: "Trial invoice",
    rows: [
      ["Purchase 01", "£40.00", "£40.25", "£40.25"],
      ["Purchase 02", "£15.00", "£15.25", "£15.25"],
      ["Credit 03", "−£10.00", "Missing"],
    ],
    finding:
      "The two purchases should total £55.50 after fees. Credit 03 is missing, so the trial invoice shows £55.50 due instead of £45.50.",
    nextStep:
      "Hold this invoice. Check how the new system imports credits and compare the next trial run.",
    steps: [
      {
        title: "Confirm the contract",
        body: "Have Finance identify affected purchases, the effective date and any credits or refunds that should stay unchanged.",
      },
      {
        title: "Compare invoice lines",
        body: "Calculate the expected amounts independently. Rift pairs each line by ID and flags missing credits, extra items and unexpected prices.",
      },
      {
        title: "Trace the differences",
        body: "Check whether other invoices under the same contract have the same problem before you start the first billing run.",
      },
    ],
  },
  {
    slug: "payments",
    title: "Payment settlements",
    headline: "The totals match. Two fees differ.",
    summary:
      "Match processor payouts to bank deposits and ledger entries. Check split deposits, test fee differences and see what needs review before sign-off.",
    scenario:
      "Both exports report $32.50 in fees. A merchant disputes one charge. The total alone can’t tell you which payment to investigate.",
    sourceLabel: "Processor fees",
    targetLabel: "Bank fees",
    rows: [
      ["Payment 01", "$12.50", "$15.00"],
      ["Payment 02", "$15.00", "$12.50"],
      ["Payment 03", "$5.00", "$5.00"],
    ],
    finding:
      "The bank reports $2.50 more on payment 01 and $2.50 less on payment 02. The settlement total hides both differences.",
    nextStep: "Check the two payments against the merchant’s fee schedule before issuing a credit.",
    steps: [
      {
        title: "Align the settlement window",
        body: "Use the same currency, settlement date and cutoff on both sides. Include refunds and reversals.",
      },
      {
        title: "Match the payment references",
        body: "Rift compares fees and amounts by payment ID. It also identifies payments that appear in only one file.",
      },
      {
        title: "Check the adjusted settlement",
        body: "After a correction, repeat the comparison to confirm the disputed lines now agree without changing unrelated payments.",
      },
    ],
  },
  {
    slug: "banking",
    title: "Banking and ledgers",
    headline: "One transfer. Two closing months.",
    summary:
      "Match ledger entries with bank statements and explain timing differences before closing the books.",
    scenario:
      "Your ledger puts an $18,400 transfer in January. The bank records it in February. Finance needs to explain the gap before signing off the January report.",
    sourceLabel: "Internal ledger",
    targetLabel: "Bank statement",
    rows: [
      ["Reference", "TR-204", "TR-204"],
      ["Amount", "$18,400", "$18,400"],
      ["Value date", "30 Jan", "2 Feb"],
    ],
    finding:
      "Both sources show TR-204 for $18,400. The value dates fall on opposite sides of the January close.",
    nextStep:
      "Confirm the bank’s settlement calendar and the date each report uses before adjusting the ledger.",
    steps: [
      {
        title: "Include the cutoff window",
        body: "Take statements covering the last days of January and the first days of February.",
      },
      {
        title: "Compare the transfer details",
        body: "Rift matches transfers by reference and checks fields such as currency, amount and value date.",
      },
      {
        title: "Separate delays from omissions",
        body: "Review an entry with a later value date separately from one that has no matching transfer at all.",
      },
    ],
  },
  {
    slug: "enterprise",
    title: "Enterprise finance",
    headline: "Which department picked up the expense?",
    summary:
      "Check journal balances and cost allocations during an ERP migration or a monthly consolidation.",
    scenario:
      "After a subsidiary moves to a new finance system, total spending still balances. Operations sees an unexpected $6,240 expense in its budget report.",
    sourceLabel: "Subsidiary journal",
    targetLabel: "Group ledger",
    rows: [
      ["Entry", "JE-718", "JE-718"],
      ["Expense", "$6,240", "$6,240"],
      ["Department", "Engineering", "Operations"],
    ],
    finding:
      "Journal entry JE-718 moved from Engineering to Operations. Company spending stays the same, but both departmental budgets change.",
    nextStep:
      "Ask the controller to confirm the department and review other entries that use the same cost code.",
    steps: [
      {
        title: "Agree on account mappings",
        body: "Get the approved mapping between the old and new charts of accounts, including department and cost centre codes.",
      },
      {
        title: "Match journal lines",
        body: "Pair entries by company, journal and line number. Rift checks the expected amount, account, department and reporting period.",
      },
      {
        title: "Review the affected budgets",
        body: "Trace related entries to a common mapping. Recheck the corrected ledger before consolidating the reports.",
      },
    ],
  },
  {
    slug: "cloud",
    title: "Cloud cost verification",
    headline: "Where did the cloud discount go?",
    summary:
      "Compare metered consumption and agreed rates with provider invoices to catch missed discounts and unexpected charges.",
    scenario:
      "Your cloud contract includes a 20% discount on compute, storage and backups. One service appears at full price. Paying the invoice as issued would cost an extra $6,000.",
    sourceLabel: "List price",
    targetLabel: "Invoice",
    rows: [
      ["Compute", "$80,000", "$64,000", "$64,000"],
      ["Storage", "$30,000", "$30,000", "$24,000"],
      ["Backups", "$5,000", "$4,000", "$4,000"],
    ],
    finding:
      "The discount reached compute and backups. Storage still costs $30,000 on the invoice instead of the agreed $24,000.",
    nextStep:
      "Confirm the storage usage and effective date with the provider. Check the corrected invoice or credit against the agreed amount.",
    steps: [
      {
        title: "Reconcile consumption",
        body: "Match the provider’s usage file with your own records by account, service and billing period. Check the units on both sides.",
      },
      {
        title: "Calculate expected charges",
        body: "Apply the agreed prices and discounts to the verified usage. Rift compares those amounts with the corresponding invoice lines.",
      },
      {
        title: "Trace the overcharge",
        body: "If the quantity agrees but the amount differs, review the rate applied to the service and any discount exclusions.",
      },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare data transfers",
    headline: "Did the record keep its patient link?",
    summary:
      "Verify that record IDs, patient references and timestamps stay together during a private data transfer.",
    scenario:
      "In a transfer rehearsal using synthetic records, one observation moves to a different patient ID. The team must trace the affected records before the new system goes live.",
    sourceLabel: "Source record",
    targetLabel: "Imported record",
    rows: [
      ["Observation ID", "OBS-62", "OBS-62"],
      ["Patient ID", "P-104", "P-140"],
      ["Recorded at", "09:15 UTC", "09:15 UTC"],
    ],
    finding:
      "Observation OBS-62 kept its timestamp, but its patient reference changed from P-104 to P-140.",
    nextStep:
      "Pause the transfer. Ask the data team to verify the ID mapping and recheck other records in the same batch.",
    steps: [
      {
        title: "Define the transfer",
        body: "Choose the fields to verify and obtain a reviewed mapping if the receiving system assigns new IDs.",
      },
      {
        title: "Check the links",
        body: "Match by observation ID. Rift compares each imported patient reference and timestamp with the expected values.",
      },
      {
        title: "Verify the replacement",
        body: "Check both patient references again after the mapping changes. Ask the responsible team to review the result before release.",
      },
    ],
  },
  {
    slug: "research",
    title: "Research data",
    headline: "Did the measurement lose its unit?",
    summary:
      "Compare scientific dataset versions and identify changes in values, units and qualifiers that could affect reproducibility.",
    scenario:
      "A new dataset keeps the value 12.5 but loses its unit. A team repeating the analysis now has to trace the measurement back to the original file.",
    sourceLabel: "Original export",
    targetLabel: "Shared dataset",
    rows: [
      ["Sample ID", "S-804", "S-804"],
      ["Value", "12.5", "12.5"],
      ["Unit", "mm", "Missing"],
    ],
    finding:
      "Sample S-804 still shows 12.5. The unit was millimetres in the original export and is blank in the new version.",
    nextStep:
      "Confirm the unit with the dataset owner. Check whether the same import dropped units on other measurements.",
    steps: [
      {
        title: "Pin the two versions",
        body: "Record the source and candidate release versions. Pair measurements by sample ID and measurement type.",
      },
      {
        title: "Compare the context",
        body: "Rift checks the selected fields together, including the value, unit and qualifiers such as “less than”.",
      },
      {
        title: "Document the revision",
        body: "Separate approved corrections from unexpected changes. Keep the comparison alongside the release notes for the next analysis.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity access reviews",
    headline: "Who can still edit payroll?",
    summary:
      "Compare current permissions with approved roles after team changes and access reviews.",
    scenario:
      "After a transfer, an employee should only be able to view payroll. An old editor role still allows changes, leaving the payroll owner with an access risk.",
    sourceLabel: "Approved role",
    targetLabel: "Current role",
    rows: [
      ["ID 501", "Editor", "Editor"],
      ["ID 502", "Viewer", "Editor"],
      ["ID 503", "Viewer", "Viewer"],
    ],
    finding: "Employee 502 still has the Editor role. The approved role is Viewer.",
    nextStep:
      "Ask the payroll owner to review the assignment and confirm the outcome in a fresh access export.",
    steps: [
      {
        title: "Choose the review date",
        body: "Collect the roles approved for each employee and application on that date.",
      },
      {
        title: "Reconcile permissions",
        body: "Rift matches the current role export to those approvals. Review unexpected roles and accounts without matching approvals.",
      },
      {
        title: "Verify the change",
        body: "After the application owner updates access, check the new export for any remaining differences.",
      },
    ],
  },
  {
    slug: "agent-migrations",
    title: "Agent-led migrations",
    headline: "Did the migration preserve every opt-out?",
    summary:
      "Check customer preferences after an agent moves records to a new platform, before the first campaign goes out.",
    scenario:
      "An agent moves a mailing list to a new email platform. One customer who opted out now appears as subscribed. A mistaken send could prompt a complaint and delay the campaign.",
    sourceLabel: "Old list",
    targetLabel: "New platform",
    rows: [
      ["ID 211", "Y", "Subscribed", "Subscribed"],
      ["ID 212", "N", "Opted out", "Opted out"],
      ["ID 213", "N", "Subscribed", "Opted out"],
    ],
    finding:
      "Customer 213 opted out in the original list. The new platform lists them as subscribed.",
    nextStep:
      "Hold the campaign. Correct the import and verify the new audience against the approved preferences.",
    steps: [
      {
        title: "Confirm the translation",
        body: "In this example Y means Subscribed and N means Opted out. Have the list owner confirm how to handle blank values too.",
      },
      {
        title: "Compare each customer",
        body: "Rift matches the two lists by customer ID and compares imported preferences with the expected status.",
      },
      {
        title: "Review changed preferences",
        body: "Give the list owner the affected IDs. Confirm the corrected audience before the first send.",
      },
    ],
  },
  {
    slug: "agents",
    title: "AI agent handoffs",
    headline: "Did the agent test its last edit?",
    summary:
      "Explore a research example that checks whether the test evidence in a coding handoff belongs to the latest revision.",
    scenario:
      "A coding agent reports a passing test, then edits the code again. If the reviewer trusts the earlier result, a defect can slip through or force a second review.",
    sourceLabel: "Required evidence",
    targetLabel: "Agent handoff",
    rows: [
      ["Code revision", "42", "42"],
      ["Tests passed on", "Revision 42", "Revision 41"],
      ["Files reviewed", "2 of 2", "2 of 2"],
    ],
    finding:
      "The test result belongs to revision 41. The reviewer still needs evidence that revision 42 passes.",
    nextStep:
      "Request a fresh test on revision 42 and check the result before handing off the change.",
    steps: [
      {
        title: "Define the evidence",
        body: "Choose the revision ID, tests and file reviews required for the handoff.",
      },
      {
        title: "Match results to revisions",
        body: "In this experiment, Rift checks the recorded evidence against the revision presented for review.",
      },
      {
        title: "Return a specific request",
        body: "Identify the check that needs repeating. The reviewer decides when the handoff is ready.",
      },
    ],
  },
];

export const relatedCases: UseCase[] = [
  {
    slug: "usage",
    title: "Usage exports",
    headline: "Do these lines belong to this customer?",
    summary: "Catch another customer’s usage in an outgoing file, even when the charges add up.",
    scenario:
      "Customer 4 expects a $250 usage report. All three lines are present and the total is right. Sending the wrong account details could expose another customer’s activity.",
    sourceLabel: "Approved",
    targetLabel: "Outgoing",
    rows: usageLines.map(({ line_id, approved, staged }) => [
      `Line ${line_id}`,
      `Customer ${approved}`,
      `Customer ${staged}`,
    ]),
    finding:
      "Lines 102 and 103 now name customer 5. Neither charge changed, so the total still comes to $250.",
    nextStep:
      "Hold the report for customer 4. Check the customer filter and review customer 5’s file before sending either report.",
    steps: [
      {
        title: "Choose the approved records",
        body: "Select usage for this customer and period independently of the export job.",
      },
      {
        title: "Pair the line IDs",
        body: "Rift compares the customer ID and charge on each line, even if the records changed order.",
      },
      {
        title: "Check the replacement",
        body: "Regenerate the affected file and compare it with the same reference. Verify the intended recipient separately before sending.",
      },
    ],
  },
  {
    slug: "charges",
    title: "Billing exports",
    headline: "Which charges moved?",
    summary: "Find offsetting errors in the itemised charges behind a correct invoice total.",
    scenario:
      "Your billing team approved $250 and the outgoing statement says $250. A customer can still dispute two charges that landed on the wrong lines.",
    sourceLabel: "Approved",
    targetLabel: "Outgoing",
    rows: [
      ["Line A", "$120.00", "$116.00"],
      ["Line B", "$80.00", "$84.00"],
      ["Line C", "$50.00", "$50.00"],
    ],
    finding: "Line A is $4 low and line B is $4 high. The two errors cancel out in the total.",
    nextStep:
      "Check how the export assigned charges to A and B. Correct both lines before releasing the statement.",
    steps: [
      {
        title: "Keep the approved amounts",
        body: "Take the line IDs and charges in cents from the approved billing run for this period.",
      },
      {
        title: "Check the finished statement",
        body: "Rift pairs each line by ID and compares the amounts. A price change on one line cannot hide an opposite change on another.",
      },
      {
        title: "Recheck both lines",
        body: "Confirm that A and B agree and that C stayed the same. Keep the comparison with the corrected statement.",
      },
    ],
  },
];

export const financeCases = ["payments", "banking", "enterprise", "billing"].map(
  slug => priorityCases.find(item => item.slug === slug)!,
);

export const useCases = [...priorityCases, ...relatedCases];
