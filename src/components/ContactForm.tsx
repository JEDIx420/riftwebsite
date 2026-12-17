"use client";

import { useSearchParams } from "next/navigation";
import { useAccess } from "./useAccess";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CircleCheck, Mail } from "lucide-react";
import { email } from "@/content/site";
import { useCases } from "@/content/useCases";
import styles from "./contact.module.css";

const interests: Record<string, string> = {
  early: "Early access",
  evaluation: "Technical evaluation",
  general: "General enquiry",
  investor: "Investor enquiry",
};
const planTopics = ["Professional", "Business", "Enterprise"].map(plan => ({
  key: plan.toLowerCase(), name: plan, topic: "Payment settlements · " + plan,
}));
const topics = [...Object.values(interests), ...useCases.map((item) => item.title), ...planTopics.map(p => p.topic)];

export function ContactForm() {
  const params = useSearchParams();
  const intent = params.get("intent") || "early";
  const plan = intent === "payments" && planTopics.find(p => p.key === params.get("plan"));
  const initial = plan ? plan.topic :
    intent === "dev" || intent === "poc"
      ? interests.evaluation
      : useCases.find((c) => c.slug === intent)?.title ||
        (Object.hasOwn(interests, intent) ? interests[intent] : interests.early);
  return <ContactRequest key={initial} initial={initial} />;
}

function ContactRequest({ initial }: { initial: string }) {
  const [interest, setInterest] = useState(initial);
  const { status, error, send, reset, onInput } = useAccess("contact");
  const general = interest === interests.general || interest === interests.investor;
  const selected = useCases.find((item) => item.title === interest);
  const plan = planTopics.find(p => p.topic === interest);
  const settlement = selected?.slug === "payments";
  const title =
    interest === interests.investor ? (
      <>
        Investor <em>enquiries</em>
      </>
    ) : general ? (
      <>
        Talk to <em>the team</em>
      </>
    ) : plan ? (
      <>Discuss <em>Rift {plan.name}.</em></>
    ) : settlement ? (
      <>Which settlement <em>took too long to review?</em></>
    ) : selected ? (
      <>
        Discuss <em>{selected.title.toLowerCase()}</em>
      </>
    ) : (
      <>
        Let’s test Rift <em>on your data.</em>
      </>
    );
  const intro =
    interest === interests.investor
      ? "Ask about the billion-record test, the opportunities for private deployments and how we plan to evaluate enterprise workloads."
      : general
        ? "Have a question about Rift or our work at Eagle Eye? Tell us what you’d like to discuss."
        : interest === interests.evaluation
          ? "Choose one costly check or upcoming migration. We can plan a pilot that measures time, computing resources and the discrepancies your team needs to find."
          : plan
            ? "Tell us how your finance team reviews payouts, how many teams need access and where you’d run Rift. We’ll discuss the proposed licence and what implementation would involve."
          : settlement
            ? "Tell us which reports you compare and where you got stuck. We’ll agree on a known discrepancy and compare Rift with your current check. The pilot covers two exports. We scope a three-source review separately."
          : selected
            ? selected.summary + " Tell us what you’d like to try first."
            : "Get an invitation to try Rift where your data lives. Tell us what you compare today and where your team spends the most time.";
  return (
    <div className={styles.back}>
      <div className={"wrap " + styles.content}>
        <div>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
          <a className="text-link" href={"mailto:" + email}>
            <Mail size={18} />
            {email}
          </a>
        </div>
        <div className={styles.panel}>
          {status === "sent" || status === "preview" ? (
            <div role="status" className={styles.confirmation}>
              <CircleCheck size={42} color="#09775a" />
              <h2>{status === "preview" ? "Saved in this local preview" : "Request received"}</h2>
              <p>
                {status === "preview"
                  ? "Your test request is on this device only. No email was sent and the live list is unchanged."
                  : "Thanks for reaching out. The Rift team will use your email to follow up."}
              </p>
              <Link href="/benchmarks/" className="text-link">
                Explore test results <ArrowRight size={17} />
              </Link>
              <button type="button" onClick={reset}>
                Make another request
              </button>
            </div>
          ) : (
            <form onInput={onInput} onSubmit={send} method="post" action="/api/access">
              <input type="text" hidden name="website" tabIndex={-1} autoComplete="off" />
              <label>
                Work email
                <input
                  name="email"
                  required
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  maxLength={254}
                />
              </label>
              <label>
                What are you interested in?
                <select
                  name="interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                >
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic === interests.evaluation ? "Enterprise pilot" : topic}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Message <span>(optional)</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder={
                    general
                      ? "What would you like to discuss?"
                      : plan
                        ? "Which reports do you reconcile, and what would you like to know about this plan?"
                      : settlement
                        ? "For example, a payout appears as two deposits and the fees differ. Describe the issue without including payment details."
                      : "What do you need to check? Roughly how many records, where do they live and how do you verify them today?"
                  }
                  maxLength={1200}
                />
              </label>
              <p>
                {interest === interests.early
                  ? "Request an invitation by email. You can leave the waitlist at any time."
                  : "We’ll use your email to respond to this request only."}{" "}
                Share a description only. Leave out confidential records and credentials. See our{" "}
                <Link href="/privacy/">privacy policy</Link>.
              </p>
              {error && (
                <p className={styles.error} role="alert">
                  {error} <a href={"mailto:" + email}>{email}</a>
                </p>
              )}
              <button type="submit" className="button" disabled={status === "saving"}>
                {status === "saving"
                  ? "Saving…"
                  : general
                    ? "Send enquiry"
                    : interest === interests.evaluation
                      ? "Request a pilot"
                      : plan
                        ? "Discuss " + plan.name
                      : settlement
                        ? "Request a settlement pilot"
                      : selected
                        ? "Request a discussion"
                        : "Request early access"}{" "}
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
