import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./AboutSection.module.css";

const DOMAINS = [
  "Agriculture",
  "Defence",
  "Surveillance",
  "Logistics",
  "Custom Drone Development",
  "Contract Manufacturing",
] as const;

const FOCUS_AREAS = [
  "Software & Firmware Integration",
  "AI Autonomy Stack",
  "Modular Payloads",
  "Advanced Materials & Composites",
  "Electronic Warfare Resilience",
  "High-Altitude & Extreme-Condition Performance",
  "Advanced Battery Technologies",
  "Swarm Systems",
] as const;

export function AboutSection() {
  return (
    <section id="about" className="section section--light" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="about-title"
            eyebrow="06 / About THANOS"
            title="Innovate. Integrate. Elevate."
            description="Founded in 2016, THANOS Technologies Private Limited is an Indian company developing unmanned aerial systems and automation solutions for real-world field operations."
          />
        </Reveal>

        <div className={styles.layout}>
          <Reveal className={styles.story}>
            <div className={styles.copy}>
              <p>
                From our 10,000 sq. ft. integrated facility in Hyderabad, THANOS brings R&amp;D, airframe engineering, firmware integration, quality management and production together under one roof.
              </p>
              <p>
                Guided by our <strong>Designed &amp; Built in India</strong> identity, we engineer purpose-driven platforms across commercial agriculture, defence reconnaissance, heavy-lift logistics, training and custom mission requirements.
              </p>
            </div>

            <div className={styles.vmGrid}>
              <div className={styles.vmBox}>
                <h3 className={styles.vmTitle}>Our Vision</h3>
                <p>
                  To be a leading force in transforming industries through smart, reliable drone and automation systems — empowering agriculture, defence, surveillance, logistics and custom applications with innovation and impact.
                </p>
              </div>
              <div className={styles.vmBox}>
                <h3 className={styles.vmTitle}>Our Mission</h3>
                <p>
                  To design, build and deliver world-class unmanned platforms and services that solve complex challenges, drive operational efficiency and enable new possibilities across multiple sectors.
                </p>
              </div>
            </div>

            <div className={styles.block}>
              <h3 className={styles.subTitle}>Areas of Operation</h3>
              <ul className={styles.chips}>
                {DOMAINS.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h3 className={styles.subTitle}>Engineering Focus</h3>
              <ul className={styles.focusList}>
                {FOCUS_AREAS.map((area, i) => (
                  <li key={area}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.actions}>
              <Link href="/custom-platforms" className="btn btn--dark">
                Explore Custom Capabilities <ArrowRight />
              </Link>
              <Link href="/#contact" className="btn btn--ghost-dark">
                Partner With THANOS
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className={styles.mediaCol}>
            <figure className={styles.figurePrimary}>
              <div className={styles.frame}>
                <Image
                  src="/images/company/thanos-facility-hyderabad.webp"
                  alt="THANOS Technologies integrated engineering and manufacturing facility in IDA Jeedimetla, Hyderabad"
                  width={1600}
                  height={1200}
                  sizes="(max-width: 960px) 92vw, 44vw"
                  quality={85}
                  className={styles.photo}
                />
              </div>
              <figcaption className={styles.caption}>
                <span>Hyderabad Facility</span>
                IDA Jeedimetla, Phase-VI — ISO 9001:2015 integrated R&amp;D and production.
              </figcaption>
            </figure>

            <figure className={styles.figureSecondary}>
              <div className={styles.frameWide}>
                <Image
                  src="/images/company/thanos-team-agri-fleet.webp"
                  alt="THANOS Technologies team alongside a fleet of agricultural spraying drones during field operations"
                  width={1800}
                  height={1350}
                  sizes="(max-width: 960px) 92vw, 44vw"
                  quality={85}
                  className={styles.photo}
                />
              </div>
              <figcaption className={styles.caption}>
                <span>Field Deployment</span>
                SYENA agricultural fleet with the THANOS operations and engineering team.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}