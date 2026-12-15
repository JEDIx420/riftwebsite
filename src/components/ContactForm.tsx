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
const topics = [...Object.values(interests), ...useCases.map((item) => item.title)];

export function ContactForm() {
  const params = useSearchParams();
  const intent = params.get("intent") || "early";
  const initial =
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
  const title =
    interest === interests.investor ? (
      <>
        Investor <em>enquiries</em>
      </>
    ) : general ? (
      <>
        Talk to <em>the team</em>
      </>
    ) : interest === interests.evaluation ? (
      <>
        Evaluate <em>Rift</em>
      </>
    ) : (
      <>
        Get <em>early access</em>
      </>
    );
  const intro =
    interest === interests.investor
      ? "Request a briefing on the agent handoff pilot, the results of our migration tests and our plans for local AI."
      : general
        ? "Have a question about Rift or our work at Eagle Eye? Tell us what you’d like to discuss."
        : interest === interests.evaluation
          ? "Tell us which two systems you want to compare and what a successful test would prove. We’ll help you plan a private evaluation."
          : selected
            ? selected.summary + " Tell us what you’d like to try first."
            : "We’re preparing Rift for early access. Tell us what you’d like to check and we’ll be in touch as invitations open.";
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
                    <option key={topic}>{topic}</option>
                  ))}
                </select>
              </label>
              <label>
                Message <span>(optional)</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder={
                    general
                      ? "What would you like to discuss?"
                      : "Which systems or workflows do you want to compare?"
                  }
                  maxLength={1200}
                />
              </label>
              <p>
                {interest === interests.early
                  ? "Request an invitation by email. You can leave the waitlist at any time."
                  : "We’ll use your email to respond to this request only."}{" "}
                Leave out sensitive data. See our{" "}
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
                      ? "Request evaluation"
                      : selected ? "Request a discussion" : "Request early access"}{" "}
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
