"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Archive, Building2, ChevronRight, Files } from "lucide-react";
import { Mark } from "@/components/Brand";
import styles from "./licensing.module.css";

const paths = [
  {
    icon: Files,
    label: "Test Rift with my team",
    title: "Evaluation",
    scope: "Internal testing",
    term: "Time-limited",
    agreement: "Written evaluation terms",
    summary:
      "Compare your own records and measure performance in an environment your team controls.",
    href: "/contact/?intent=evaluation",
    action: "Request an evaluation",
  },
  {
    icon: Building2,
    label: "Deploy in production",
    title: "Commercial use",
    scope: "Agreed deployments",
    term: "As agreed with Eagle Eye",
    agreement: "Signed commercial licence",
    summary:
      "Agree on the versions, environments and duration your organisation needs to run Rift.",
    href: "/contact/?intent=general",
    action: "Discuss commercial use",
  },
  {
    icon: Archive,
    label: "Check an earlier release",
    title: "Earlier releases",
    scope: "v0.1.1 and earlier",
    term: "Original grant applies",
    agreement: "Apache License 2.0",
    summary:
      "Check the licence included with your copy. Existing Apache grants remain in effect for those releases.",
    href: "#earlier-releases",
    action: "Review release terms",
  },
];

function Watermark() {
  return (
    <svg className={styles.watermark} aria-hidden="true" viewBox="0 0 540 158" fill="none">
      {Array.from({ length: 22 }, (_, i) => (
        <path
          key={i}
          d={`M-14 ${36 + i * 4} C160 ${38 + i * 3} 260 ${152 - i * 6} 398 ${58 + i * 3} S546 ${32 - i * 3} 564 ${40 + i * 2}`}
          stroke="currentColor"
          strokeWidth=".9"
        />
      ))}
    </svg>
  );
}

export function LicenceGuide() {
  const [choice, setChoice] = useState(0);
  const path = paths[choice];
  return (
    <section className={styles.hero}>
      <div className={"wrap " + styles.layout}>
        <div>
          <h1>
            A Rift licence for <em>your next step.</em>
          </h1>
          <p className="lead">Choose what you want to do to see which terms apply.</p>
          <fieldset className={styles.paths}>
            <legend>How will you use Rift?</legend>
            {paths.map(({ label, icon: Icon }, index) => (
              <label key={label}>
                <input
                  type="radio"
                  name="licence"
                  checked={choice === index}
                  onChange={() => setChoice(index)}
                />
                <span>
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  {label}
                  <ChevronRight size={19} aria-hidden="true" />
                </span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className={styles.paper}>
          <Watermark />
          <div className={styles.brand} aria-hidden="true">
            <Mark /> Rift
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div key={path.title} className={styles.summary}>
              <h2>{path.title}</h2>
              <p>{path.summary}</p>
              <dl>
                <div>
                  <dt>Scope</dt>
                  <dd>{path.scope}</dd>
                </div>
                <div>
                  <dt>Duration</dt>
                  <dd>{path.term}</dd>
                </div>
                <div>
                  <dt>Agreement</dt>
                  <dd>{path.agreement}</dd>
                </div>
              </dl>
              <Link className="button" href={path.href}>
                {path.action} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
