// Keep the business outcome and deployment guidance beside the full walkthrough.
// Other pages reuse the sample records without loading these longer explanations.
type Brief = {
  emphasis: string;
  outcome: string;
  local: string;
  action: string;
  href: string;
};

export const briefs: Record<string, Brief> = {
  "data-engineering": {
    emphasis: "One price changed.",
    outcome:
      "A count of missing, added and changed records, with example IDs and affected fields. The team can trace a price error back to the step that loaded it into the warehouse.",
    local:
      "Run the check beside the files your data pipeline produces. In a laptop test with a billion synthetic records per side, Rift found all 3,200 planted discrepancies.",
    action: "See the billion-record test",
    href: "/benchmarks/#billion",
  },
  billing: {
    emphasis: "before customers do.",
    outcome:
      "Invoice line IDs for missing credits, extra purchases and unexpected prices. Finance can trace a disputed line back to the contract and decide which invoices to hold.",
    local:
      "Your billing team can rehearse a contract change using real account histories inside your environment. The rate sheet and customer records can stay with the billing system.",
    action: "See the billing migration tests",
    href: "/benchmarks/#migration",
  },
  payments: {
    emphasis: "Two fees differ.",
    outcome:
      "Payment references for the fees that differ, plus a count of payments missing from either file. The settlement team can open a dispute with the right transaction in hand.",
    local:
      "Run the comparison where the bank and processor files already arrive. Your team can investigate a disputed fee without uploading a day’s transactions to another service.",
    action: "Try offsetting charges in the lab",
    href: "/reconciliation-lab/",
  },
  banking: {
    emphasis: "Two closing months.",
    outcome:
      "A list of transfer references and the fields that differ. The team preparing the close can check which gaps are timing differences and which still need investigation.",
    local:
      "Staff can check sensitive statements inside the bank’s reporting environment. When a revised statement arrives, Rift can reuse prior results for unaffected groups of files.",
    action: "See how a recheck works",
    href: "/benchmarks/#recheck",
  },
  enterprise: {
    emphasis: "the expense?",
    outcome:
      "Journal references and the accounts or cost centres that changed. A controller can use those references to check whether one mapping affected several departments.",
    local:
      "Reconcile subsidiary exports inside the finance environment. When one business unit sends a replacement, Rift can reuse results for groups whose data stayed the same.",
    action: "Try an incremental comparison",
    href: "/reconciliation-lab/#incremental",
  },
  cloud: {
    emphasis: "discount go?",
    outcome:
      "The service and billing period behind each disputed charge. Your team can distinguish a usage difference from a missing discount and gather the right evidence for the provider.",
    local:
      "Run beside your existing usage exports and keep negotiated rates private. For recurring checks, measure the work saved when only a fraction of the files change.",
    action: "Check several files together",
    href: "/developers/#manifest",
  },
  healthcare: {
    emphasis: "its patient link?",
    outcome:
      "The record IDs and fields that disagree, so the transfer team can revisit individual links before accepting the import. Clinical review remains with the care team.",
    local:
      "Run the comparison in an environment approved for those records. Keep reports under the same access controls because they can include sensitive identifiers.",
    action: "See where Rift processes data",
    href: "/security/",
  },
  research: {
    emphasis: "lose its unit?",
    outcome:
      "A record of which sample IDs and fields changed between releases. Researchers can document corrections and decide which analyses to repeat.",
    local:
      "A team can compare versions on its own research systems, including unpublished measurements. Rechecking a revised file can reuse results for unchanged groups.",
    action: "See how repeat checks work",
    href: "/benchmarks/#recheck",
  },
  cybersecurity: {
    emphasis: "edit payroll?",
    outcome:
      "Account IDs and roles that differ from the approval list. Application owners can investigate specific assignments and verify changes in a fresh export.",
    local:
      "Permission lists reveal who can access sensitive systems. Keeping the exports and findings inside your review environment limits where that information travels.",
    action: "Review local data handling",
    href: "/security/",
  },
  "agent-migrations": {
    emphasis: "every opt-out?",
    outcome:
      "The IDs of people whose imported preferences differ from the approved list. The campaign owner can investigate the affected records before sending a message.",
    local:
      "Check the result of an automated migration without giving another service a copy of the mailing list. The review can use customer IDs in place of names or email addresses.",
    action: "Compare a warehouse migration",
    href: "/solutions/data-engineering/",
  },
  agents: {
    emphasis: "its last edit?",
    outcome:
      "In the handoff experiment, the reviewer could see which check was missing or out of date and which revision needed a fresh run.",
    local:
      "The experiment used evidence from the build environment. A local check lets the reviewer trace the decision back to the test run and revision stored there.",
    action: "Read the handoff experiment",
    href: "/benchmarks/#agents",
  },
  usage: {
    emphasis: "this customer?",
    outcome:
      "A line ID and changed field for each account mismatch in this sample. The export owner can check the customer filter and find the other affected files.",
    local:
      "Check the finished report on the system that produced it. Your team can hold a file containing another customer’s records before it leaves your environment.",
    action: "Inspect ten simulated deliveries",
    href: "/benchmarks/#deliveries",
  },
  charges: {
    emphasis: "moved?",
    outcome:
      "The IDs of the affected lines, even when the invoice total stays the same. Billing can verify both corrections and check that the other charges still match.",
    local:
      "Compare itemised statements alongside the billing run. Your team can resolve a disputed line without sending a full set of customer invoices to another service.",
    action: "See what invoice totals missed",
    href: "/benchmarks/#billing",
  },
};
