import Link from "next/link";
import { CONTACT, NAV_LINKS, SERVICE_LINKS, SITE, SOCIAL_LINKS } from "@/data/company";
import { PRODUCTS } from "@/data/products";
import { ArrowUpRight, GlobeIcon, MailIcon, PhoneIcon, PinIcon } from "../ui/Icons";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

const FOOTER_PRODUCTS = PRODUCTS.filter((p) =>
  ["syena-h10i", "uluka-x5", "gaja-30", "hybrid-vtol-fixed-wing", "aja", "thanos-gcs"].includes(p.slug),
);

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer} aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        THANOS Technologies footer
      </h2>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo height={30} />
          <p className={styles.motto}>{SITE.motto}</p>
          <p className={styles.about}>
            {SITE.legalName} designs and builds unmanned aerial systems for agriculture, defence, surveillance, logistics and custom applications. Established {SITE.founded}.
          </p>
          <p className={styles.identity}>{SITE.identity}</p>
        </div>

        <nav aria-label="Quick links" className={styles.col}>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products" className={styles.col}>
          <h3 className={styles.colTitle}>Products</h3>
          <ul>
            {FOOTER_PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`}>{p.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/products" className={styles.all}>
                All products
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services" className={styles.col}>
          <h3 className={styles.colTitle}>Services</h3>
          <ul>
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/#contact">Enquire Now</Link>
            </li>
          </ul>
        </nav>

        <address className={`${styles.col} ${styles.contact}`}>
          <h3 className={styles.colTitle}>Contact</h3>
          <ul>
            <li>
              <PinIcon />
              <span>
                {CONTACT.address.lines.map((l) => (
                  <span key={l} className={styles.block}>
                    {l}
                  </span>
                ))}
              </span>
            </li>
            <li>
              <PhoneIcon />
              <span>
                {CONTACT.phones.map((ph) => (
                  <a key={ph.tel} href={`tel:${ph.tel}`} className={styles.block}>
                    {ph.display}
                  </a>
                ))}
              </span>
            </li>
            <li>
              <MailIcon />
              <span>
                <a href={`mailto:${CONTACT.salesEmail}`} className={styles.block}>
                  {CONTACT.salesEmail}
                </a>
                <a href={`mailto:${CONTACT.email}`} className={styles.block}>
                  {CONTACT.email}
                </a>
              </span>
            </li>
            <li>
              <GlobeIcon />
              <a href={CONTACT.website} rel="noopener">
                www.thanos.in
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>
          © {year} {SITE.legalName}. All rights reserved.
        </p>
        <ul className={styles.social} aria-label="Social media">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
                <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}