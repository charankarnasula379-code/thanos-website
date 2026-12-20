import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./Services.module.css";

interface ServiceItem {
  number: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  cta: string;
  href: string;
  image: { src: string; alt: string; fit: "contain" | "cover" };
  theme: "light" | "dark" | "accent";
}

const SERVICES: readonly ServiceItem[] = [
  {
    number: "01",
    label: "Standard Platforms",
    title: "Drones",
    description:
      "Production unmanned aerial platforms engineered for agriculture, surveillance, heavy-lift logistics, training and maritime surface operations.",
    points: [
      "Agriculture spraying (SYENA-H10i, DGCA Type Certified)",
      "Surveillance, FPV, heavy-lift & Hybrid VTOL platforms",
      "Ground Control Station, USV and training systems",
    ],
    cta: "Explore Drones",
    href: "/products",
    image: {
      src: "/images/products/syena-h10i.webp",
      alt: "THANOS SYENA-H10i agricultural drone platform",
      fit: "contain",
    },
    theme: "light",
  },
  {
    number: "02",
    label: "Components & Spares",
    title: "Drone Parts",
    description:
      "Genuine platform components, airframe assemblies and replacement parts engineered to keep THANOS unmanned systems operational in the field.",
    points: [
      "Platform-matched structural and propulsion components",
      "After-sales support for fleet operators and dealers",
      "Direct technical verification with our Hyderabad team",
    ],
    cta: "Explore Parts",
    href: "/parts",
    image: {
      src: "/images/products/component-motor-propeller-detail.webp",
      alt: "Close-up of a THANOS brushless motor, carbon arm and folding propeller assembly",
      fit: "cover",
    },
    theme: "dark",
  },
  {
    number: "03",
    label: "Engineering & Manufacturing",
    title: "Custom Drone Solutions",
    description:
      "Application-specific UAV development and contract manufacturing tailored to defined operational, payload and environmental requirements.",
    points: [
      "Application-specific drone design & custom configurations",
      "Payload integration, prototyping & field validation",
      "ISO 9001:2015 manufacturing & subsystem assembly",
    ],
    cta: "Discuss Your Requirements",
    href: "/custom-platforms",
    image: {
      src: "/images/products/custom-platform-5kg.webp",
      alt: "THANOS custom-engineered multirotor platform",
      fit: "contain",
    },
    theme: "accent",
  },
];

export function Services() {
  return (
    <section id="services" className="section section--paper" aria-labelledby="services-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="services-title"
            eyebrow="04 / Services"
            title="Engineering solutions beyond standard platforms."
            description="From field-ready unmanned systems and genuine components to bespoke airframe design and contract manufacturing."
          />
        </Reveal>

        <div className={styles.grid}>
          {SERVICES.map((s, idx) => (
            <Reveal key={s.number} delay={idx * 90} className={styles.revealWrap}>
              <article className={`${styles.card} ${styles[s.theme]}`}>
                <div className={styles.media}>
                  <span className={styles.badge}>
                    <span>{s.number}</span>
                    <i>/</i>
                    <span>{s.label}</span>
                  </span>
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 960px) 92vw, 31vw"
                    quality={85}
                    className={s.image.fit === "cover" ? styles.imgCover : styles.imgContain}
                  />
                </div>

                <div className={styles.body}>
                  <h3 className={styles.title}>{s.title}</h3>
                  <p className={styles.desc}>{s.description}</p>
                  <ul className={styles.points}>
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <Link href={s.href} className={styles.cta}>
                    <span>{s.cta}</span>
                    <ArrowRight />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}