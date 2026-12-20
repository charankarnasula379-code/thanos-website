import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "../ui/Icons";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      {/* full-bleed photographic hero featuring the real THANOS Hybrid VTOL Fixed Wing Drone */}
      <div className={styles.backdrop}>
        <Image
          src="/images/hero/hero-vtol-flight.webp"
          alt="THANOS Hybrid VTOL Fixed Wing Drone flying above a sea of clouds at dusk"
          fill
          preload
          sizes="100vw"
          quality={85}
          className={styles.photo}
        />
      </div>

      <div className={styles.shade} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>Designed &amp; Built in India · Since 2016</p>
        <h1 id="hero-title" className={styles.title}>
          <span className={styles.strong}>Engineering the next era</span>{" "}
          <span className={styles.light}>of unmanned systems.</span>
        </h1>
        <p className={styles.desc}>
          Purpose-driven aerial platforms and intelligent engineering solutions designed for demanding real-world applications.
        </p>
        <div className={styles.actions}>
          <Link href="/#products" className="btn btn--primary">
            Explore our platforms <ArrowRight />
          </Link>
          <Link href="/#about" className="btn btn--light">
            Discover THANOS
          </Link>
        </div>
      </div>

      <Link href="/#products" className={styles.scroll} aria-label="Scroll to products">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </Link>
    </section>
  );
}