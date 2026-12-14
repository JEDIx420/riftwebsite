// Each prompt describes one possible use for the planned local model.
// The sample rows, checks and review instructions live in content/useCases.
type Brief = {
  emphasis: string;
  prompt: string;
  approach: string;
};

export const briefs: Record<string, Brief> = {
  agents: {
    emphasis: "its last edit?",
    prompt: "Can I hand this change to the next reviewer?",
    approach:
      "The agent could trace each test result to a revision, ask Rift to check it against the handoff rules and request a fresh run for anything out of date.",
  },
  payments: {
    emphasis: "Two fees differ.",
    prompt: "Do any fee differences cancel each other out?",
    approach:
      "The agent could look for offsetting amounts in Rift’s report, pair the disputed payment IDs and draft a question for the settlement team.",
  },
  banking: {
    emphasis: "closing months.",
    prompt: "Is this transfer missing or just late?",
    approach:
      "The agent could widen the search to the next statement, ask Rift to check the reference and amount, then flag transfers that crossed the closing date.",
  },
  "agent-migrations": {
    emphasis: "every opt-out?",
    prompt: "Which customers should we hold back from this campaign?",
    approach:
      "The agent could ask Rift to check every imported preference against the consent rules and prepare a list of customers whose choices changed.",
  },
  cloud: {
    emphasis: "discount go?",
    prompt: "Which services missed the agreed rate?",
    approach:
      "The agent could propose the contract discount as a rule, ask Rift to check it across the bill and draft a credit request for the lines that fail.",
  },
  cybersecurity: {
    emphasis: "edit payroll?",
    prompt: "Whose permissions exceed their last approval?",
    approach:
      "The agent could compare the approved roles with the latest export, group extra permissions by application and prepare a review for each owner.",
  },
  "data-engineering": {
    emphasis: "One price changed.",
    prompt: "Does a change in units explain all the new prices?",
    approach:
      "The agent could suggest a cents-to-dollars conversion, ask Rift to test it against every price and send the failures to the migration team.",
  },
  enterprise: {
    emphasis: "the expense?",
    prompt: "What moved into the operations budget?",
    approach:
      "The agent could ask Rift to check the department on each journal line, group the changes by cost code and show the controller where spending shifted.",
  },
  billing: {
    emphasis: "before customers do.",
    prompt: "Which customers would pay more than we approved?",
    approach:
      "The agent could ask Rift to apply the new rule to purchases, check credits separately and prepare a list of invoices to hold for review.",
  },
  healthcare: {
    emphasis: "its patient link?",
    prompt: "Which observations now point to a different patient?",
    approach:
      "The agent could ask Rift to compare the patient reference within each observation and group changed links by import batch for the data team.",
  },
  research: {
    emphasis: "lose its unit?",
    prompt: "Which measurements lost context during import?",
    approach:
      "The agent could check the value, unit and qualifier together, then ask Rift to find other rows that lost the same field in this batch.",
  },
};
