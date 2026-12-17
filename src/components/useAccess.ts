"use client";
import { useRef, useState, type FormEvent } from "react";
import { trackInvestigation, trackAccess, type AccessForm } from "./analytics";

function testAddress(value: FormDataEntryValue) {
  if (typeof value !== "string") return true;
  const [name, domain] = value.trim().toLowerCase().split("@");
  return (
    !domain ||
    /(^|[+._-])test(\d|[+._-]|$)/.test(name) ||
    /\.(test|invalid|example|localhost)$/.test(domain) ||
    ["localhost", "example.org", "example.com", "example.net", "eagleeyesystems.in", "rift.lt"].includes(domain)
  );
}

export function useAccess(form: AccessForm) {
  const started = useRef(false);
  const onInput = (event: FormEvent<HTMLFormElement>) => {
    if (started.current || !event.nativeEvent.isTrusted) return;
    const field = event.target;
    if (!(field instanceof HTMLElement) || field.hidden) return;
    const interest = event.currentTarget.elements.namedItem("interest");
    if (interest instanceof HTMLSelectElement && interest.value === "Investor enquiry") return;
    started.current = trackAccess(form, "lead_form_start");
  };
  const saving = useRef(false);
  const [status, setStatus] = useState<"idle" | "saving" | "preview" | "sent">("idle");
  const [error, setError] = useState("");
  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving.current) return;
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    saving.current = true;
    setStatus("saving");
    setError("");
    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      const data = await res.json();
      if (res.ok && data.ok === true) {
        setStatus(data.local ? "preview" : "sent");
        // Classify the request locally. Never pass a form value to analytics.
        if (
          data.local === false &&
          !payload.website &&
          !testAddress(payload.email) &&
          payload.interest !== "Investor enquiry"
        ) {
          const contact = payload.interest !== "Early access";
          trackAccess(form, contact ? "generate_lead" : "sign_up");
          if (payload.interest === "Payment settlements") trackInvestigation("request_settlement_pilot");
        }
      } else {
        setStatus("idle");
        setError(data.error || "Please try again or email the team.");
      }
    } catch {
      setError("We couldn’t confirm your request. Try again or email the team directly.");
      setStatus("idle");
    } finally {
      saving.current = false;
    }
  };

  const reset = () => {
    started.current = false;
    setStatus("idle");
  };
  return { status, error, send, reset, onInput };
}
