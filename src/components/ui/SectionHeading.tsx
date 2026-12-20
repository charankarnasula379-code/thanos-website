import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** optional element (e.g. a link) aligned to the right on wide screens */
  aside?: ReactNode;
}

export function SectionHeading({ eyebrow, title, description, id, align = "left", tone = "light", aside }: SectionHeadingProps) {
  return (
    <header className={cx(styles.heading, align === "center" && styles.center, tone === "dark" && styles.dark)}>
      <div className={styles.main}>
        <p className={cx("eyebrow", "eyebrow--rule", styles.eyebrow)}>{eyebrow}</p>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        {description ? <p className={cx("lead", styles.desc)}>{description}</p> : null}
      </div>
      {aside ? <div className={styles.aside}>{aside}</div> : null}
    </header>
  );
}