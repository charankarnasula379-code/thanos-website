"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./MotionHero.module.css";

type PreviewCard = {
  src: string;
  alt: string;
  label: string;
  title: string;
  fit?: "cover" | "contain";
  tone: string;
};

const DECK: PreviewCard[] = [
  { src: "/images/hero/hero-gaja-20.webp", alt: "THANOS Gaja 20 heavy-lift drone", label: "3D film", title: "GAJA 20", tone: "#17191c" },
  { src: "/images/products/uluka-x5.webp", alt: "THANOS Uluka X5 surveillance drone", label: "SaaS", title: "ULUKA X5", fit: "contain", tone: "#20242a" },
  { src: "/images/hero/hero-vtol-flight.webp", alt: "THANOS hybrid VTOL drone in flight", label: "Field story", title: "HYBRID VTOL", tone: "#17252a" },
  { src: "/images/products/syena-h10i.webp", alt: "THANOS Syena H10i agricultural drone", label: "Product film", title: "SYENA H10i", fit: "contain", tone: "#252126" },
  { src: "/images/hero/hero-gaja-30.webp", alt: "THANOS Gaja 30 heavy-lift drone", label: "3D reveal", title: "GAJA 30", tone: "#302718" },
  { src: "/images/company/thanos-team-agri-fleet.webp", alt: "THANOS team with agricultural drone fleet", label: "Behind the build", title: "FIELD OPERATIONS", tone: "#1d2820" },
  { src: "/images/products/aja.webp", alt: "THANOS AJA high-endurance UAV", label: "Platform story", title: "AJA", fit: "contain", tone: "#20242b" },
  { src: "/images/products/component-motor-propeller-detail.webp", alt: "Close-up of drone motor and propeller components", label: "Engineering", title: "PROPULSION", fit: "contain", tone: "#222326" },
  { src: "/images/products/gaja-30.webp", alt: "THANOS Gaja 30 multirotor platform", label: "Heavy lift", title: "GAJA SERIES", fit: "contain", tone: "#282019" },
  { src: "/images/hero/hero-uluka-x5.webp", alt: "THANOS Uluka X5 in a field setting", label: "Mission profile", title: "SURVEILLANCE", tone: "#1b2429" },
  { src: "/images/products/unmanned-surface-vehicle.webp", alt: "THANOS unmanned surface vehicle", label: "Unmanned systems", title: "SURFACE VEHICLE", fit: "contain", tone: "#1d252b" },
  { src: "/images/products/thanos-gcs.webp", alt: "THANOS ground control station", label: "Control systems", title: "GROUND CONTROL", fit: "contain", tone: "#242424" },
  { src: "/images/products/fpv-micro-type-1.webp", alt: "THANOS micro FPV drone", label: "FPV", title: "MICRO FPV", fit: "contain", tone: "#20232a" },
  { src: "/images/company/thanos-facility-hyderabad.webp", alt: "THANOS engineering facility in Hyderabad", label: "Made in India", title: "THE FACILITY", tone: "#252321" },
  { src: "/images/products/hybrid-vtol-fixed-wing.webp", alt: "THANOS hybrid VTOL fixed-wing platform", label: "Aerial platform", title: "FIXED WING", fit: "contain", tone: "#20252a" },
  { src: "/images/hero/hero-sky.webp", alt: "Sky above the THANOS flight environment", label: "Flight story", title: "ABOVE THE FIELD", tone: "#24313a" },
];

const FEATURED: PreviewCard[] = [
  {
    src: "/images/hero/hero-gaja-30.webp",
    alt: "THANOS Gaja 30 heavy-lift drone",
    label: "Kinetic text",
    title: "GAJA 30",
    tone: "#1b1d20",
  },
  {
    src: "/images/products/component-motor-propeller-detail.webp",
    alt: "Detailed drone motor and propeller assembly",
    label: "3D reveal",
    title: "ENGINEERED IN DETAIL",
    fit: "contain",
    tone: "#17191d",
  },
  {
    src: "/images/company/thanos-team-agri-fleet.webp",
    alt: "THANOS team and agricultural drone fleet in operation",
    label: "Field story",
    title: "BUILT FOR THE FIELD",
    tone: "#20241f",
  },
];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
const pulse = (value: number, center: number, radius: number) => clamp(1 - Math.abs(value - center) / radius);

function setNumber(element: HTMLElement, name: string, value: number) {
  element.style.setProperty(name, String(value));
}

export function MotionHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      const travel = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = clamp(-section.getBoundingClientRect().top / travel);
      const reveal = smoothstep(0.15, 0.43, progress);
      const compact = smoothstep(0.16, 0.32, progress);
      const wash = smoothstep(0.58, 0.98, progress);

      setNumber(section, "--scroll-progress", progress);
      section.style.setProperty("--deck-y", `${-progress * 86}px`);
      section.style.setProperty("--deck-scale", String(1 - progress * 0.095));
      section.style.setProperty("--copy-y", `${-reveal * 54}px`);
      section.style.setProperty("--copy-opacity", String(1 - reveal * 0.88));
      section.style.setProperty("--full-nav-opacity", String(1 - compact));
      section.style.setProperty("--compact-nav-opacity", String(compact));
      section.style.setProperty("--full-nav-pointer", compact > 0.98 ? "none" : "auto");
      section.style.setProperty("--compact-nav-pointer", compact > 0.02 ? "auto" : "none");
      section.style.setProperty("--wash-opacity", String(wash * 0.96));

      const featureValues = [
        pulse(progress, 0.29, 0.19),
        pulse(progress, 0.58, 0.18),
        pulse(progress, 0.82, 0.16),
      ];
      featureValues.forEach((value, index) => {
        section.style.setProperty(`--feature-${index + 1}-opacity`, String(value));
        section.style.setProperty(`--feature-${index + 1}-y`, `${(1 - value) * 34}px`);
        section.style.setProperty(`--feature-${index + 1}-scale`, String(0.96 + value * 0.04));
      });
      const actionVisibility = Math.max(...featureValues);
      section.style.setProperty("--feature-action-opacity", String(actionVisibility));
      section.style.setProperty("--feature-action-y", `${(1 - actionVisibility) * 34}px`);
      section.style.setProperty("--feature-action-pointer", actionVisibility > 0.02 ? "auto" : "none");
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className={styles.motionHero} aria-label="MotionSmith-style hero showcase">
      <div className={styles.stickyStage}>
        <div className={styles.ambient} aria-hidden="true" />

        <div className={styles.deck} aria-hidden="true">
          {DECK.map((card, index) => {
            const offset = index - (DECK.length - 1) / 2;
            const style = {
              "--card-x": `${offset * 53}px`,
              "--card-y": `${Math.abs(offset) * 4.5}px`,
              "--card-angle": `${offset * 5.05}deg`,
              zIndex: 20 + index,
              "--card-tone": card.tone,
            } as CSSProperties;

            return (
              <article className={styles.deckCard} key={card.title + index} style={style}>
                <div className={styles.deckMedia}>
                  <Image
                    src={card.src}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 42vw, 20vw"
                    quality={82}
                    priority={index < 4}
                    style={{ objectFit: card.fit ?? "cover" }}
                  />
                </div>
                <div className={styles.deckCaption}>
                  <span>{card.label}</span>
                  <strong>{card.title}</strong>
                </div>
              </article>
            );
          })}
        </div>

        <div className={styles.copy} id="hero-copy">
          <h1>
            <span>Say it.</span>
            <span>Your AI makes</span>
            <span>the <em>video.</em></span>
          </h1>
          <p>MotionSmith lets Claude, Codex and Cursor make videos on your own computer.</p>
          <Link href="/#products" className={styles.startButton}>
            <span>Start your first video</span>
            <span className={styles.buttonMark} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 12h12M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 5v14M7 8v8M11 10v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".45" />
              </svg>
            </span>
          </Link>
        </div>

        <div className={styles.featureLayer}>
          {FEATURED.map((card, index) => (
            <article
              key={card.title}
              className={`${styles.featuredCard} ${[styles.featureOne, styles.featureTwo, styles.featureThree][index]}`}
              aria-label={`${card.label}: ${card.title}`}
            >
              <div className={styles.featureMedia} style={{ background: card.tone }}>
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 700px) 48vw, 30vw"
                  quality={88}
                  style={{ objectFit: card.fit ?? "cover" }}
                  priority={index === 0}
                />
              </div>
              <div className={styles.featureCaption}>
                <span>{card.label}</span>
                <h2>{card.title}</h2>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.featureAction}>
          <span>Featured work</span>
          <Link href="/#products">Make one like this <span aria-hidden="true">↗</span></Link>
          <button type="button" aria-label="Close featured action" onClick={(event) => {
            const layer = event.currentTarget.closest(`.${styles.featureAction}`);
            layer?.classList.add(styles.dismissed);
          }}>×</button>
        </div>

        <nav className={styles.desktopNav} aria-label="Hero navigation">
          <Link href="/" className={styles.wordmark}>
            <span className={styles.brandGlyph} aria-hidden="true"><i /><i /></span>
            <span>MotionSmith</span>
          </Link>
          <div className={styles.navLinks}>
            <Link href="/#products">Make</Link>
            <Link href="/#products">Explore</Link>
            <Link href="/#about">Learn</Link>
            <Link href="/#contact">Pricing</Link>
          </div>
          <div className={styles.navActions}>
            <Link href="/#contact">Connect MCP</Link>
            <Link href="/#contact">Log in</Link>
            <Link href="/#contact" className={styles.signUp}>Sign up</Link>
          </div>
        </nav>

        <nav className={styles.compactNav} aria-label="Compact hero navigation">
          <Link href="/" className={styles.wordmark}>
            <span className={styles.brandGlyph} aria-hidden="true"><i /><i /></span>
            <span>MotionSmith</span>
          </Link>
          <Link href="/#contact" className={styles.compactSignUp}>Sign up</Link>
          <button
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
          {menuOpen && (
            <div className={styles.menuPanel}>
              <Link href="/#products" onClick={() => setMenuOpen(false)}>Make</Link>
              <Link href="/#products" onClick={() => setMenuOpen(false)}>Explore</Link>
              <Link href="/#about" onClick={() => setMenuOpen(false)}>Learn</Link>
              <Link href="/#contact" onClick={() => setMenuOpen(false)}>Pricing</Link>
            </div>
          )}
        </nav>

        <div className={styles.bottomWash} aria-hidden="true" />
        <div className={styles.scrollCue} aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
