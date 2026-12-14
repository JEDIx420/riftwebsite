import styles from "./metric.module.css";

/** The text is a single selectable value. The rolling copy is decorative. */
export function Metric({ value }: { value: string }) {
  return (
    <span className={styles.number}>
      <span className={styles.value}>{value}</span>
      <span aria-hidden="true" className={styles.reel}>
        {Array.from(value, (glyph, i) => (
          <span key={i} data-glyph={glyph} style={{ transitionDelay: i * 32 + "ms" }} />
        ))}
      </span>
    </span>
  );
}
