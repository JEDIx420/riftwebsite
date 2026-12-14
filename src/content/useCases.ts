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

// Illustrative comparisons. The experiments behind these examples are separate
// from the sample values used to walk a visitor through each decision.
export const useCases: UseCase[] = [
  {
    slug: "agents",
    title: "AI agent handoffs",
    headline: "Did the agent test its last edit?",
    summary:
      "Check an agent’s work against the evidence your team requires before the next agent takes over.",
    scenario:
      "A coding agent finishes a change and marks it ready for review. The tests passed, but the agent made one more edit after the run.",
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
      "Ask the agent to rerun the tests on revision 42. Check the new result before handing off the change.",
    steps: [
      {
        title: "Set the handoff rules",
        body: "Choose the tests and files a reviewer must check for each revision.",
      },
      {
        title: "Check what happened",
        body: "Rift checks the recorded test runs and file reviews against the proposed change.",
      },
      {
        title: "Return a precise request",
        body: "Your workflow can pause the handoff and tell the agent which check to repeat.",
      },
    ],
  },
  {
    slug: "payments",
    title: "Payment settlements",
    headline: "The totals match. Two fees differ.",
    summary:
      "Spot missing payments, unexpected fees and credits that never reached the bank, even when the daily totals balance.",
    scenario:
      "A payment processor and a bank both report $32.50 in fees. A merchant questions one charge, so the settlement team compares the fees by payment ID.",
    sourceLabel: "Processor fees",
    targetLabel: "Bank fees",
    rows: [
      ["Payment 01", "$12.50", "$15.00"],
      ["Payment 02", "$15.00", "$12.50"],
      ["Payment 03", "$5.00", "$5.00"],
    ],
    finding:
      "The bank reports $2.50 more on the first payment and $2.50 less on the second. The differences cancel out in the total.",
    nextStep: "Check both payments against the merchant’s fee schedule before issuing a credit.",
    steps: [
      {
        title: "Pair the payments",
        body: "Match the processor’s export to the bank statement using a shared payment reference.",
      },
      {
        title: "Check each fee",
        body: "Rift highlights changed amounts and payments that appear on only one side.",
      },
      {
        title: "Investigate the exceptions",
        body: "Give the settlement team the affected IDs and both amounts for each dispute.",
      },
    ],
  },
  {
    slug: "banking",
    title: "Banking and ledgers",
    headline: "One transfer. Two different closing months.",
    summary:
      "Find transfers that appear in both banks’ records but fall on different dates or carry different amounts.",
    scenario:
      "Your ledger puts a transfer in January. The partner bank lists the same transfer in February, leaving an unexplained gap at month end.",
    sourceLabel: "Internal ledger",
    targetLabel: "Bank statement",
    rows: [
      ["Reference", "TR-204", "TR-204"],
      ["Amount", "$18,400", "$18,400"],
      ["Value date", "30 Jan", "2 Feb"],
    ],
    finding:
      "The reference and amount match. The two value dates place $18,400 on opposite sides of the January close.",
    nextStep:
      "Check the bank’s settlement calendar and cutoff time before deciding how to record the transfer.",
    steps: [
      {
        title: "Include the cutoff window",
        body: "Export both ledgers with a few days on either side of month end.",
      },
      {
        title: "Match by reference",
        body: "Rift compares currency, amount and value date for each transfer.",
      },
      {
        title: "Separate late entries",
        body: "Review transfers with different dates separately from entries missing altogether.",
      },
    ],
  },
  {
    slug: "agent-migrations",
    title: "Agent-led migrations",
    headline: "Did the AI agent preserve every opt-out?",
    summary:
      "Check that an AI agent carried customer preferences into a new system before the first campaign goes out.",
    scenario:
      "An AI agent moves customer records to a new email platform. The old list used Y and N for marketing consent. The new platform uses Subscribed and Opted out.",
    sourceLabel: "Old list",
    targetLabel: "New platform",
    rows: [
      ["ID 211", "Y", "Subscribed", "Subscribed"],
      ["ID 212", "N", "Opted out", "Opted out"],
      ["ID 213", "N", "Subscribed", "Opted out"],
    ],
    finding: "Customer 213 opted out. The agent added them to the mailing list anyway.",
    nextStep:
      "Pause the campaign and ask the agent to check the import. Compare the corrected list again before sending.",
    steps: [
      {
        title: "Set the translation rule",
        body: "Map Y to Subscribed and N to Opted out using the original consent records.",
      },
      {
        title: "Verify the agent’s work",
        body: "Rift matches customers by ID and checks each imported preference against the approved rule.",
      },
      {
        title: "Send exceptions back",
        body: "Give the agent the affected IDs and expected values so it can trace the mistake.",
      },
    ],
  },
  {
    slug: "cloud",
    title: "Cloud costs",
    headline: "Where did the cloud discount go?",
    summary:
      "Compare cloud invoices with usage and contract rates to find missed discounts and unexpected charges.",
    scenario:
      "Your cloud provider agreed to a 20% discount on compute, storage and backups. Finance checks the monthly invoice against the list price for actual usage.",
    sourceLabel: "List price",
    targetLabel: "Invoice",
    rows: [
      ["Compute", "$80,000", "$64,000", "$64,000"],
      ["Storage", "$30,000", "$30,000", "$24,000"],
      ["Backups", "$5,000", "$4,000", "$4,000"],
    ],
    finding:
      "The discount reached compute and backups. Storage was billed at full price, leaving a $6,000 overcharge.",
    nextStep: "Send the storage line, usage figures and agreed rate to the provider for review.",
    steps: [
      {
        title: "Match the billing period",
        body: "Pair the usage report and invoice by account, service and month.",
      },
      {
        title: "Apply the contract",
        body: "Calculate each expected charge from usage and the approved rates. Rift checks those amounts against the bill.",
      },
      {
        title: "Check the credit",
        body: "Keep the disputed line and compare the next invoice to confirm the provider applied the credit.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity access reviews",
    headline: "Who still has access to edit payroll?",
    summary:
      "Help cybersecurity teams spot permissions that no longer match the roles managers approved.",
    scenario:
      "After a team transfer, a manager approves read-only payroll access for one employee. The security team checks the approved roles against a current export from the payroll system.",
    sourceLabel: "Approved role",
    targetLabel: "Current role",
    rows: [
      ["ID 501", "Editor", "Editor"],
      ["ID 502", "Viewer", "Editor"],
      ["ID 503", "Viewer", "Viewer"],
    ],
    finding: "Employee 502 can still edit payroll. Their manager approved viewing only.",
    nextStep:
      "Ask the payroll owner to review the extra permission and confirm the outcome in the next export.",
    steps: [
      {
        title: "Gather approvals",
        body: "Use the roles approved for each employee and application on the review date.",
      },
      {
        title: "Compare current access",
        body: "Rift pairs accounts with approvals and flags any role that differs from the one on file.",
      },
      {
        title: "Close the review",
        body: "Route each difference to the application owner and keep a record of the decision.",
      },
    ],
  },
  {
    slug: "data-engineering",
    title: "Data migrations",
    headline: "Every row arrived. One price changed.",
    summary:
      "Check that a new pipeline preserves what each field means, from prices and dates to individual items inside an order.",
    scenario:
      "A new reporting system stores prices in dollars. The old system stores cents. The row counts agree, so the team checks the conversion before switching reports.",
    sourceLabel: "Old system · cents",
    targetLabel: "New system · dollars",
    rows: [
      ["Order 101", "1,250", "$12.50", "$12.50"],
      ["Order 102", "3,600", "$36.00", "$36.00"],
      ["Order 103", "4,900", "$490.00", "$49.00"],
    ],
    finding:
      "Dividing by 100 explains the first two prices. Order 103 should show $49.00, so the new report overstates it by $441.00.",
    nextStep:
      "Trace order 103 through the conversion step and rerun the comparison before switching reports.",
    steps: [
      {
        title: "Take matching snapshots",
        body: "Export the same set of orders from both systems at the same cutoff.",
      },
      {
        title: "Test the conversion",
        body: "Rift checks which prices follow the cents-to-dollars rule and which fall outside it.",
      },
      {
        title: "Recheck the fix",
        body: "Repeat the comparison after the pipeline changes to catch any new differences.",
      },
    ],
  },
  {
    slug: "enterprise",
    title: "Enterprise finance",
    headline: "Which department picked up the expense?",
    summary:
      "Compare journal entries across finance systems and catch expenses assigned to the wrong account, team or reporting period.",
    scenario:
      "A subsidiary sends its monthly journals to the group finance system. Total spending agrees, but the operations team sees an unexpected jump in its budget report.",
    sourceLabel: "Subsidiary journal",
    targetLabel: "Group ledger",
    rows: [
      ["Entry", "JE-718", "JE-718"],
      ["Expense", "$6,240", "$6,240"],
      ["Department", "Engineering", "Operations"],
    ],
    finding:
      "The group ledger allocates the $6,240 expense to Operations. The company total hides the change in departmental spending.",
    nextStep:
      "Ask the controller to confirm the correct department and review other entries using the same cost code.",
    steps: [
      {
        title: "Line up the journals",
        body: "Pair entries by company, journal number and line number.",
      },
      {
        title: "Check the allocation",
        body: "Rift compares each amount alongside its account, department and reporting period.",
      },
      {
        title: "Support the close",
        body: "Share the affected lines with the people who approve each department’s figures.",
      },
    ],
  },
  {
    slug: "billing",
    title: "Billing migrations",
    headline: "Catch a missing credit before customers do.",
    summary:
      "Run old and new billing systems side by side. Check approved price changes and find the charges that still need review.",
    scenario:
      "A new billing system adds an approved 25p fee to each purchase line. The finance team runs a trial invoice to check that credits carry over unchanged.",
    sourceLabel: "Current invoice",
    targetLabel: "Trial invoice",
    rows: [
      ["Purchase 01", "£40.00", "£40.25", "£40.25"],
      ["Purchase 02", "£15.00", "£15.25", "£15.25"],
      ["Credit 03", "−£10.00", "Missing"],
    ],
    finding:
      "Both fees follow the new policy. The missing credit leaves the customer owing £10 more than the approved total.",
    nextStep:
      "Hold this invoice, check how the new system imports credits and compare the next trial run.",
    steps: [
      {
        title: "Agree on the changes",
        body: "Have Finance approve the pricing rules and confirm how to pair old and new invoice lines.",
      },
      {
        title: "Check every line",
        body: "Rift helps separate expected fees from missing credits, duplicate charges and rounding differences.",
      },
      {
        title: "Review before sending",
        body: "Give the billing team the exact invoice and line numbers that need attention.",
      },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare data transfers",
    headline: "Did the record keep its patient link?",
    summary:
      "Check that record IDs, patient references and individual fields stay together when healthcare data moves between systems.",
    scenario:
      "A team rehearses a transfer using synthetic records. Both systems list the same observation, but the receiving system links it to a different patient ID.",
    sourceLabel: "Source record",
    targetLabel: "Imported record",
    rows: [
      ["Observation ID", "OBS-62", "OBS-62"],
      ["Patient ID", "P-104", "P-140"],
      ["Recorded at", "09:15 UTC", "09:15 UTC"],
    ],
    finding:
      "The observation ID and time agree. The patient reference inside the record changed from P-104 to P-140.",
    nextStep: "Ask the data team to verify the patient ID mapping and rerun the transfer test.",
    steps: [
      {
        title: "Define the transfer check",
        body: "Choose the record IDs, patient links and fields that should stay the same.",
      },
      {
        title: "Inspect each record",
        body: "Rift compares the selected fields, including references inside a record.",
      },
      {
        title: "Trace changed links",
        body: "Send the record ID and the exact changed field to the team managing the transfer.",
      },
    ],
  },
  {
    slug: "research",
    title: "Research data",
    headline: "Did the measurement lose its unit?",
    summary:
      "Compare research exports field by field so that units, limits and sample identifiers survive the trip into a shared dataset.",
    scenario:
      "Two teams combine their measurement files. A sample keeps its value during import, but the unit column ends up blank.",
    sourceLabel: "Original export",
    targetLabel: "Shared dataset",
    rows: [
      ["Sample ID", "S-804", "S-804"],
      ["Value", "12.5", "12.5"],
      ["Unit", "mm", "Missing"],
    ],
    finding:
      "The number 12.5 made it through the import. Without its unit, another team cannot safely compare it with other measurements.",
    nextStep: "Confirm the unit in the original file and check other samples from the same import.",
    steps: [
      {
        title: "Identify each measurement",
        body: "Pair records using the sample ID and the type of measurement.",
      },
      {
        title: "Keep the context",
        body: "Rift compares each value with its unit and qualifiers such as “less than”.",
      },
      {
        title: "Resolve missing details",
        body: "Give the dataset owner a list of affected samples to check before sharing the results.",
      },
    ],
  },
];
