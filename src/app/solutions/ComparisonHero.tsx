import type { ReactNode } from "react";
import { Comparison } from "@/components/Example";
import type { UseCase } from "@/content/useCases";
import styles from "./comparison.module.css";

// The lines travel in pairs, opening into two ridges around the sample.
export function Contours() {
  return (
    <svg
      className={styles.contours}
      aria-hidden="true"
      viewBox="0 0 1440 620"
      preserveAspectRatio="none"
      fill="none"
    >
      {Array.from({ length: 28 }, (_, i) => (
        <path
          key={i}
          stroke="currentColor"
          strokeWidth="0.95"
          d={`M-5 ${360 + i * 8} C390 ${112 + i * 22} 490 ${690 - i * 10} 827 ${451 - i * 2.8} S1170 ${6 + i * 19} 1450 ${122 + i * 15}`}
        />
      ))}
    </svg>
  );
}

type HeroProps = { children: ReactNode } & (
  | { item: UseCase; panel?: never }
  | { item?: never; panel: ReactNode }
);

export function ComparisonHero({ item, children, panel }: HeroProps) {
  return (
    <section className={styles.hero}>
      <Contours />
      <div className={"wrap " + styles.inner}>
        <div className={styles.intro}>{children}</div>
        <div className={styles.demo}>
          {item ? <Comparison item={item} /> : panel}
        </div>
      </div>
    </section>
  );
}
