"use client";
import { useState, type FormEvent } from "react";

export function useAccess() {
  const [status, setStatus] = useState<"idle" | "saving" | "preview" | "sent">("idle");
  const [error, setError] = useState("");
  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget));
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
      if (res.ok && data.ok === true) setStatus(data.local ? "preview" : "sent");
      else {
        setStatus("idle");
        setError(data.error || "Please try again or email the team.");
      }
    } catch {
      setError("We couldn’t confirm your request. Try again or email the team directly.");
      setStatus("idle");
    }
  };

  return { status, error, send, reset: () => setStatus("idle") };
}
