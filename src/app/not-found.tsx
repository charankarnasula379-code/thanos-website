import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <p className="eyebrow eyebrow--rule">404 / Page Not Found</p>
        <h1 className={styles.title}>This route is off-course.</h1>
        <p className={styles.desc}>
          The page or platform you requested could not be found. Return to the homepage or browse the 2026 product catalogue.
        </p>
        <div className={styles.actions}>
          <Link href="/" className="btn btn--primary">
            Back to Home <ArrowRight />
          </Link>
          <Link href="/products" className="btn btn--light">
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}