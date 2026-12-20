import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/sections/ContactForm";
import { ArrowRight } from "@/components/ui/Icons";
import { CONTACT } from "@/data/company";
import styles from "./parts.module.css";

export const metadata: Metadata = {
  title: "Drone Parts & Replacement Components",
  description:
    "Genuine platform components, assemblies and replacement parts supported directly by the THANOS Technologies engineering and after-sales team in Hyderabad.",
  alternates: { canonical: "/parts" },
};

const SUPPORT_AREAS = [
  {
    index: "01",
    title: "Airframe & Structural Assemblies",
    desc: "Platform-matched carbon-fibre and aerospace-grade aluminium structural components engineered for THANOS UAVs.",
  },
  {
    index: "02",
    title: "Propulsion & Field Spares",
    desc: "Replacement propulsion assemblies, landing gear and field-serviceable hardware verified against your platform configuration.",
  },
  {
    index: "03",
    title: "After-Sales Technical Verification",
    desc: "Because component specifications vary by model and revision, our Hyderabad support team confirms compatibility and lead times per enquiry.",
  },
];

export default function PartsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className="eyebrow eyebrow--rule">Services / 02 — Drone Parts</p>
            <h1 className={styles.title}>Genuine components &amp; replacement parts.</h1>
            <p className={styles.lead}>
              THANOS supports fleet operators, dealers, FPOs and institutional customers with platform-matched components and after-sales technical assistance. Share your platform model and requirement so our team can confirm exact compatibility and availability.
            </p>
            <div className={styles.actions}>
              <a href="#parts-enquiry" className="btn btn--primary">
                Request Parts Support <ArrowRight />
              </a>
              <Link href="/products" className="btn btn--light">
                View Platforms
              </Link>
            </div>
          </div>

          <figure className={styles.figure}>
            <Image
              src="/images/products/component-motor-propeller-detail.webp"
              alt="Detail of a THANOS UAV motor mount, carbon-fibre arm and folding propeller"
              width={1200}
              height={900}
              sizes="(max-width: 960px) 92vw, 45vw"
              quality={85}
              priority
              className={styles.image}
            />
            <figcaption>Detail crop from the THANOS Uluka-X5 platform — motor, carbon arm and folding propeller assembly.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--light" aria-labelledby="parts-how">
        <div className="container">
          <p className="eyebrow eyebrow--rule">How Parts Support Works</p>
          <h2 id="parts-how" className={styles.secTitle}>
            Verified per platform, not generic stock.
          </h2>
          <div className={styles.cards}>
            {SUPPORT_AREAS.map((item) => (
              <article key={item.index} className={styles.card}>
                <span className={styles.num}>{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="parts-enquiry" className="section section--paper" aria-labelledby="parts-form-title">
        <div className={`container ${styles.formLayout}`}>
          <div>
            <p className="eyebrow eyebrow--rule">Direct Technical Desk</p>
            <h2 id="parts-form-title" className={styles.secTitle}>
              Enquire about replacement parts.
            </h2>
            <p className="lead">
              Include your THANOS platform name (for example SYENA-H10i, Uluka-X5 or Gaja-20) and the assembly or component you need assistance with.
            </p>
            <p className={styles.direct}>
              Sales &amp; Spares: <a href={`mailto:${CONTACT.salesEmail}`}>{CONTACT.salesEmail}</a> ·{" "}
              <a href={`tel:${CONTACT.phones[0].tel}`}>{CONTACT.phones[0].display}</a>
            </p>
          </div>
          <div className={styles.formBox}>
            <ContactForm
              defaultEnquiryType="Drone Parts"
              defaultMessage="Platform model: &#10;Required component / assembly: "
            />
          </div>
        </div>
      </section>
    </>
  );
}