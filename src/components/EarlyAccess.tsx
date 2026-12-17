"use client";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Valley } from "./Valley";
import { useAccess } from "./useAccess";
import styles from "./early.module.css";

export function EarlyAccess() {
  const { status, send, error, onInput } = useAccess("waitlist");
  const success = status === "preview" || status === "sent";
  return (
    <section data-chapter="" id="early-access" className={styles.scene}>
      <div className="wrap">
        <h2 className="heading">
          Bring one settlement <em>that took too long.</em>
        </h2>
        <p>
          Choose two exports and a discrepancy you’ve already resolved. Compare the
          records each method flags, active review time and the final decision.
          Describe the problem here and keep the files on your own systems.
        </p>
        <Link className="button" href="/contact/?intent=payments">
          Request a settlement pilot <ArrowRight size={17} />
        </Link>
        <p>Or join the early access list for an invitation by email.</p>
        {success ? (
          <div className={styles.success} role="status">
            <CircleCheck size={24} />
            {status === "preview"
              ? "Saved in this local preview. No email was sent."
              : "You’re on the list. We’ll be in touch as invitations open."}
          </div>
        ) : (
          <form
            onInput={onInput}
            onSubmit={send}
            action="/api/access"
            method="post"
          >
            <input
              type="text"
              hidden
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
            <input type="hidden" name="interest" value="Early access" />
            <input
              name="email"
              required
              type="email"
              aria-label="Work email"
              autoComplete="email"
              maxLength={254}
              placeholder="Your work email"
            />
            <button
              type="submit"
              className="button"
              disabled={status === "saving"}
            >
              {status === "saving" ? "Saving…" : "Join the waitlist"}
              <ArrowRight size={17} />
            </button>
          </form>
        )}
        {error && (
          <div className={styles.error} role="alert">
            {error} <Link href="/contact/">Contact us</Link>
          </div>
        )}
        <div className={styles.more}>
          <Link href="/contact/?intent=payments">Request a pilot</Link>
          <Link href="/privacy/">Privacy</Link>
        </div>
      </div>
      <Valley scene="dusk" />
    </section>
  );
}
