"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { applyConsent, consentKey, privacySignal, productionSite, readConsent, rememberConsent, trackPage } from "./analytics";
import styles from "./analytics.module.css";

export function AnalyticsPreferences() {
  const path = usePathname();
  const [active, setActive] = useState(false);
  const [optedOut, setOptedOut] = useState(false);
  const [show, setShow] = useState(false);
  const firstButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!productionSite()) return;
    setActive(true);
    function sync() {
      setOptedOut(privacySignal());
      const choice = readConsent();
      setShow(!choice);
      applyConsent(choice);
      trackPage();
    }
    sync();
    function onStorage(e: StorageEvent) {
      if (e.key === consentKey || e.key === null) sync();
    }
    function onReturn() {
      if (!document.hidden && (privacySignal() || !readConsent())) sync();
    }
    document.addEventListener("visibilitychange", onReturn);
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", sync);
    return () => {
      document.removeEventListener("visibilitychange", onReturn);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  useEffect(() => {
    trackPage();
  }, [path]);

  function choose(choice: "accepted" | "declined") {
    try {
      rememberConsent(privacySignal() ? "declined" : choice);
    } catch {
      // In private browsing the choice applies to this document only.
    }
    applyConsent(choice);
    trackPage();
    setShow(false);
  }

  if (!active) return null;
  return (
    <>
      <button
        className={styles.settings}
        type="button"
        aria-expanded={show}
        onClick={() => {
          setShow(true);
          requestAnimationFrame(() => firstButton.current?.focus({ preventScroll: true }));
        }}
      >
        Cookie settings
      </button>
      {show && createPortal(
        <aside aria-label="Analytics cookies" className={styles.notice}>
          <p>
            {optedOut
              ? "Global Privacy Control is on. Analytics is off in this browser."
              : "May we use Google Analytics cookies to measure visits, sample interactions, form starts and completed requests?"}{" "}
            <Link href="/privacy/#activity">Privacy</Link>
          </p>
          <div>
            <button ref={firstButton} type="button" onClick={() => choose("declined")}>{optedOut ? "Keep analytics off" : "Decline"}</button>
            {!optedOut && <button type="button" onClick={() => choose("accepted")}>Allow analytics</button>}
          </div>
        </aside>,
        document.body,
      )}
    </>
  );
}
