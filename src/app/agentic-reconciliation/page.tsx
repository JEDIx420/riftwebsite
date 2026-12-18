import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Closing } from "@/components/Section";
import { pageMeta } from "@/content/site";
import { feeStudy } from "../../../public/examples/settlement-evidence.json";
import { ComparisonHero } from "../solutions/ComparisonHero";
import { FeeInvestigation } from "./FeeInvestigation";
import product from "../product/product.module.css";
import home from "../payments.module.css";
import styles from "./investigation.module.css";

export const metadata = pageMeta(
  "/agentic-reconciliation/",
  "Agentic reconciliation for payment operations",
  "See how an AI assistant selects checks, Rift’s PGDS engine tests a fee rule against every comparable payout and a finance reviewer decides what to approve.",
);

const steps = [
  {
    name: "1. Ask about the difference",
    detail: "The ledger is $5.50 higher than the bank. Ask whether processing fees could explain it. The assistant can choose a deduction check and a separate comparison of currency totals.",
    href: "/solutions/payments/",
  },
  {
    name: "2. Check the payments that match",
    detail: "The $4.00 and $1.50 gaps equal the fees on B101 and B102. The same rule fails on B103. PGDS flags the conflict so the analyst can check the first two postings individually.",
    href: "/insights/reconcile-payouts-to-bank-deposits/",
  },
  {
    name: "3. Review the corrected export",
    detail: "Request the itemised fee postings. If they confirm an error, obtain a corrected ledger and rerun the check. A separate reviewer signs that version. A replacement file reopens the review.",
    href: "/product/#review-history",
  },
];

const questions = [
  {
    title: "What can the assistant do today?",
    answer: "In the private workspace, the assistant can select read-only checks for missing entries, posting dates, references, totals and possible deductions. It can choose the wrong check, so Rift shows you which one ran. It cannot change payments, post a journal entry or approve a settlement.",
  },
  {
    title: "What does PGDS verify?",
    answer: "PGDS stands for Proof-Guided Delta Synthesis. In settlement review it tests whether omitted fees, refunds or reversals can reproduce the amounts in the bank or ledger. It shows which differences fit, which remain and which correct matches would break. A matching calculation alone cannot establish why someone booked an entry.",
  },
  {
    title: "What leaves our network?",
    answer: "You can run the checks locally. The optional cloud planner is off by default. When enabled, you confirm each question before it goes to OpenAI. You can also share rule categories and verdicts to prioritise a finding. Keep names, amounts and payment references out of the question.",
  },
  {
    title: "Which integrations are ready to evaluate?",
    answer: "We tested read-only Stripe, Razorpay and Microsoft Dynamics 365 Business Central connectors with simulated services. The bank statement and control totals came from separate files. A live pilot needs authorised access and a check of your account, currency and payout references.",
  },
  {
    title: "What can a reviewer take away?",
    answer: "The private workspace records the question, selected checks, source evidence and result. Your team can replay the investigation locally without calling the model again. Treat the export as sensitive financial data.",
  },
];

export default function AgenticReconciliation() {
  return (
    <>
      <ComparisonHero panel={<FeeInvestigation />}>
        <div className={home.label}>Payment operations · Cloud AI preview</div>
        <h1>Agentic reconciliation <em>for payments.</em></h1>
        <p className="lead">
          Could missing fees explain yesterday’s payout gap? An AI assistant
          selects the checks. Rift’s PGDS engine tests the arithmetic on your
          infrastructure. Your team decides what to approve.
        </p>
        <div className={product.actions}>
          <Link className="button" href="/contact/?intent=payments">
            Plan a private pilot <ArrowRight size={17} />
          </Link>
          <a className="text-link" href="#pgds">
            How PGDS works <ArrowDown size={16} />
          </a>
        </div>
      </ComparisonHero>

      <section className={"wrap section " + product.local} id="pgds">
        <div>
          <div className={home.label}>Inside a settlement investigation</div>
          <h2 className="heading">Two gaps fit. <em>One payout rules it out.</em></h2>
          <p className="lead">
            A fee rule can explain every difference you’re looking at and
            still be wrong for the rest of the file. PGDS checks every
            comparable payout in the run, including the ones that already balance.
          </p>
          <p className={"lead " + product.challenge}>
            The $49 payout is the reason to stop. A blanket change would turn
            it into $50 and create a new discrepancy.
          </p>
          <Link className="text-link" href="/solutions/payments/#payout">
            Try a different ledger <ArrowRight size={16} />
          </Link>
        </div>
        <div className={product.tasks}>
          {steps.map(({ name, detail, href }) => (
            <Link href={href} key={href}>
              <h3>{name}</h3>
              <p>{detail}</p>
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.study} id="settlement-study">
        <div className={"wrap section " + product.local}>
          <div>
            <div className={home.label}>Controlled study · Olist payment data</div>
            <h2 className="heading">Would Rift flag <em>the right entries?</em></h2>
            <p className="lead">
              We used 1,622 public payment amounts from Brazilian marketplace
              Olist to simulate five settlement days. Each day we left fees out
              of two ledger postings and kept a third correct. Then we supplied
              a corrected ledger.
            </p>
            <details id="study-method" className={styles.method}>
              <summary>Inspect the five daily results</summary>
              <p>
                We calculated expected totals separately from Rift. The excess
                is the amount by which the simulated ledger exceeded the bank
                total. Each day went from two exceptions to zero after correction.
              </p>
              <table aria-label="Controlled fee study by settlement day">
                <thead>
                  <tr><th scope="col">May 2018</th><th scope="col">Payments</th><th scope="col">Excess (BRL)</th></tr>
                </thead>
                <tbody>
                  {feeStudy.days.map(({ date, payments, excessCentavos }) => (
                    <tr key={date}>
                      <th scope="row"><time dateTime={date}>May {Number(date.slice(-2))}</time></th>
                      <td>{payments}</td>
                      <td>{(excessCentavos / 100).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className={product.guides}>
                <a className="text-link" href="/examples/settlement-evidence.json" download>
                  Download study results (JSON) <ArrowDown size={16} />
                </a>
                <a className="text-link" href="https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce">
                  Original Olist dataset <ArrowUpRight size={16} />
                </a>
              </div>
            </details>
          </div>
          <div>
            <dl className={styles.results}>
              <div><dt>10/10</dt><dd>Planted ledger differences flagged across five days</dd></div>
              <div><dt>5/5</dt><dd>Correct payouts identified as at risk from the proposed rule</dd></div>
              <div><dt>5/5</dt><dd>Corrected days balanced on recheck</dd></div>
            </dl>
            <p className={home.note}>
              We simulated the fees, provider responses, ledger errors and cloud
              planner. These results measure Rift’s checks on this exercise.
              Live AI accuracy and customer time savings remain unmeasured.
            </p>
          </div>
        </div>
      </section>

      <section className={"wrap section " + product.questions} id="review-controls">
        <div>
          <h2 className="heading">What stays <em>under your control?</em></h2>
          <div className={product.guides}>
            <Link className="text-link" href="/security/#model-access">
              Review cloud AI access <ArrowRight size={16} />
            </Link>
            <Link className="text-link" href="/product/#review-history">
              Follow a sign-off <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className={product.faq + " " + styles.controls}>
          {questions.map(({ title, answer }, index) => (
            <details key={title} open={index === 0}>
              <summary>{title}<Plus size={20} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <Closing
        title="Bring a payout you’ve already investigated."
        text="Use one resolved discrepancy to compare the records flagged, time spent reviewing and evidence available at sign-off. We’ll agree on any three-source or cloud AI work separately."
        href="/contact/?intent=payments"
        action="Request a settlement pilot"
      />
    </>
  );
}
