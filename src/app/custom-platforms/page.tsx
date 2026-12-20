import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/sections/ContactForm";
import { ArrowRight } from "@/components/ui/Icons";
import { CUSTOM_PLATFORMS } from "@/data/products";
import styles from "./custom-platforms.module.css";

export const metadata: Metadata = {
  title: "Custom Drone Solutions & Contract Manufacturing",
  description:
    "Application-specific UAV design, custom configurations, payload integration, prototyping and ISO 9001:2015 contract manufacturing from THANOS Technologies, Hyderabad.",
  alternates: { canonical: "/custom-platforms" },
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    desc: "Application, payload, endurance, operating environment and deployment constraints.",
  },
  {
    step: "02",
    title: "Concept Engineering",
    desc: "Airframe architecture, propulsion sizing, integration feasibility and design proposals.",
  },
  {
    step: "03",
    title: "Prototype & Integration",
    desc: "Airframe fabrication, electronics, embedded firmware, software and payload integration.",
  },
  {
    step: "04",
    title: "Validation & Production",
    desc: "Flight testing, iteration, quality inspection and agreed handover or contract manufacturing.",
  },
] as const;

const CAPABILITIES = [
  "Application-specific drone design",
  "Custom configurations & range tuning",
  "Modular payload & sensor integration",
  "Rapid prototyping & flight validation",
  "ISO 9001:2015 contract manufacturing & subsystem assembly",
  "Agriculture, surveillance, mapping, delivery, logistics & defence",
] as const;

export default function CustomPlatformsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className="eyebrow eyebrow--rule">Services / 03 — Custom Drone Solutions</p>
          <h1 className={styles.title}>Your requirement. Our technology.</h1>
          <p className={styles.lead}>
            Application-specific UAV design, custom payload integration, prototyping and ISO 9001:2015 contract manufacturing — engineered and built at our 10,000 sq. ft. facility in Hyderabad.
          </p>
          <div className={styles.actions}>
            <a href="#custom-enquiry" className="btn btn--primary">
              Discuss Your Requirements <ArrowRight />
            </a>
            <Link href="/products" className="btn btn--light">
              Standard Platforms
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--light" aria-labelledby="process-heading">
        <div className="container">
          <p className="eyebrow eyebrow--rule">From Brief to Delivery</p>
          <h2 id="process-heading" className={styles.secTitle}>
            Engineering &amp; manufacturing process.
          </h2>
          <div className={styles.processGrid}>
            {PROCESS_STEPS.map((p) => (
              <article key={p.step} className={styles.stepCard}>
                <span className={styles.stepNum}>{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            ))}
          </div>

          <div className={styles.capBox}>
            <h3>Core Capabilities</h3>
            <ul>
              {CAPABILITIES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="examples-heading">
        <div className="container">
          <p className="eyebrow eyebrow--rule">2026 Catalogue · Pages 14–15</p>
          <h2 id="examples-heading" className={styles.secTitle}>
            Custom platform configurations.
          </h2>
          <p className="lead">
            Representative custom-built multirotor platforms from the THANOS 2026 Catalogue, spanning 1 kg to 10 kg payload classes.
          </p>

          <div className={styles.platformGrid}>
            {CUSTOM_PLATFORMS.map((cp, idx) => (
              <article key={cp.slug} className={styles.platformCard}>
                <div className={styles.stage}>
                  <span className={styles.tag}>Custom · 0{idx + 1}</span>
                  <Image
                    src={cp.image.src}
                    alt={cp.image.alt}
                    width={cp.image.width}
                    height={cp.image.height}
                    sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 31vw"
                    quality={85}
                    className={styles.image}
                  />
                </div>
                <dl className={styles.specs}>
                  <div>
                    <dt>Payload</dt>
                    <dd>{cp.payload}</dd>
                  </div>
                  <div>
                    <dt>Flight Time</dt>
                    <dd>{cp.flightTime}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="custom-enquiry" className="section section--light" aria-labelledby="custom-form-title">
        <div className={`container ${styles.formLayout}`}>
          <div>
            <p className="eyebrow eyebrow--rule">Start a Conversation</p>
            <h2 id="custom-form-title" className={styles.secTitle}>
              Share your project brief.
            </h2>
            <p className="lead">
              Tell us about your operating environment, payload targets, endurance goals, integration interfaces or production volumes.
            </p>
          </div>
          <div className={styles.formBox}>
            <ContactForm defaultEnquiryType="Custom Drone Solutions" />
          </div>
        </div>
      </section>
    </>
  );
}