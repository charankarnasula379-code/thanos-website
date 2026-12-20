import type { ComponentType, SVGProps } from "react";
import { IconCalendar, IconCertificate, IconChip, IconIndia, IconShield, IconSupport } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./WhyThanos.module.css";

interface Pillar {
  metric: string;
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const PILLARS: readonly Pillar[] = [
  {
    metric: "INDIA",
    title: "Designed & Built in India",
    description:
      "Indigenous UAV engineering, prototyping and assembly from our 10,000 sq. ft. Hyderabad facility — built for demanding Indian field conditions.",
    Icon: IconIndia,
  },
  {
    metric: "2016",
    title: "Established in 2016",
    description:
      "A decade of focused R&D and deployment across agriculture, defence, surveillance, heavy-lift logistics and custom unmanned systems.",
    Icon: IconCalendar,
  },
  {
    metric: "ISO",
    title: "ISO 9001:2015 Certified",
    description:
      "Quality-led engineering, inspection and manufacturing processes with an annual production capacity of up to 3,000 drones.",
    Icon: IconCertificate,
  },
  {
    metric: "DGCA",
    title: "DGCA Type Certified UAVs",
    description:
      "Our flagship SYENA-H10i agricultural spraying UAV holds DGCA Type Certification, supporting compliant commercial field operations.",
    Icon: IconShield,
  },
  {
    metric: "R&D",
    title: "Engineering & Integration",
    description:
      "In-house software and firmware integration, modular payload interfaces, advanced composite structures and autonomy research.",
    Icon: IconChip,
  },
  {
    metric: "SUPPORT",
    title: "Customer & Field Support",
    description:
      "Trusted by farmers, FPOs, dealers and institutional operators with responsive after-sales support, training drones and genuine spares.",
    Icon: IconSupport,
  },
];

export function WhyThanos() {
  return (
    <section id="why-thanos" className={`section section--dark ${styles.section}`} aria-labelledby="why-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="why-title"
            eyebrow="05 / Why THANOS"
            tone="dark"
            title={
              <>
                Indigenous by design. <span className={styles.accent}>Engineered for performance.</span>
              </>
            }
            description="Every THANOS platform is backed by indigenous R&D, certified quality processes and integrated manufacturing in Hyderabad."
          />
        </Reveal>

        <div className={styles.stats} aria-label="Key company figures">
          <div className={styles.stat}>
            <span className={styles.statVal}>2016</span>
            <span className={styles.statLabel}>Year Established</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>ISO 9001:2015</span>
            <span className={styles.statLabel}>Quality Management</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>10,000 sq. ft.</span>
            <span className={styles.statLabel}>Hyderabad Facility</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>Up to 3,000</span>
            <span className={styles.statLabel}>Annual Drone Capacity</span>
          </div>
        </div>

        <ul className={styles.grid}>
          {PILLARS.map(({ metric, title, description, Icon }, idx) => (
            <li key={title} className={styles.item}>
              <Reveal delay={Math.min((idx % 3) * 70, 140)} className={styles.itemInner}>
                <div className={styles.top}>
                  <span className={styles.iconWrap}>
                    <Icon />
                  </span>
                  <span className={styles.metric}>{metric}</span>
                </div>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.desc}>{description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}