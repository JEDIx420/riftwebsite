import type { ReactNode } from "react";
import styles from "./policy.module.css";

type PolicyProps = {
  title: ReactNode;
  updated?: { iso: string; label: string };
  intro: string;
  sections: { id: string; heading: string; body: ReactNode }[];
};

export function Policy({ title, intro, sections, updated }: PolicyProps) {
  return (
    <article>
      <header className={styles.title}>
        <div className={"wrap " + styles.width}>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
          <p>
            Last updated <time dateTime={updated?.iso ?? "2026-12-14"}>{updated?.label ?? "14 December 2026"}</time>.
          </p>
        </div>
      </header>
      <div className={"wrap " + styles.width + " " + styles.layout}>
        <nav aria-label="On this page" className={styles.index}>
          {sections.map(({ id, heading }, i) => (
            <a href={"#" + id} key={id}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {heading}
            </a>
          ))}
        </nav>
        <div className={styles.content}>
          {sections.map(({ id, heading, body }) => (
            <section key={id} id={id} data-reveal>
              <h2>{heading}</h2>
              {body}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
