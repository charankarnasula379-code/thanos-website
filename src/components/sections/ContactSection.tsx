import { CONTACT, whatsappLink } from "@/data/company";
import { GlobeIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { ContactForm } from "./ContactForm";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  return (
    <section id="contact" className="section section--paper" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow="07 / Contact & Enquiry"
            title="Let's build what's next."
            description="Discuss your mission requirements, product enquiries or engineering collaboration with THANOS."
          />
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.details}>
            <div className={styles.panel}>
              <p className={styles.panelEyebrow}>Official Contact</p>
              <h3 className={styles.panelTitle}>THANOS Technologies</h3>

              <ul className={styles.list}>
                <li>
                  <MailIcon />
                  <div>
                    <span className={styles.itemLabel}>General Email</span>
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </div>
                </li>
                <li>
                  <MailIcon />
                  <div>
                    <span className={styles.itemLabel}>Sales Email</span>
                    <a href={`mailto:${CONTACT.salesEmail}`}>{CONTACT.salesEmail}</a>
                  </div>
                </li>
                <li>
                  <PhoneIcon />
                  <div>
                    <span className={styles.itemLabel}>Phone</span>
                    <div className={styles.stack}>
                      {CONTACT.phones.map((ph) => (
                        <a key={ph.tel} href={`tel:${ph.tel}`}>
                          {ph.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
                <li>
                  <GlobeIcon />
                  <div>
                    <span className={styles.itemLabel}>Website</span>
                    <a href={CONTACT.website} rel="noopener">
                      https://www.thanos.in/
                    </a>
                  </div>
                </li>
                <li>
                  <PinIcon />
                  <div>
                    <span className={styles.itemLabel}>Address</span>
                    <address className={styles.address}>
                      {CONTACT.address.lines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </address>
                  </div>
                </li>
              </ul>

              <div className={styles.waWrap}>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waBtn}
                >
                  <WhatsAppIcon />
                  <span>Chat on WhatsApp</span>
                  <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className={styles.formWrap}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}