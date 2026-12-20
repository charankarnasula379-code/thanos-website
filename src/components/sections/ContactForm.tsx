"use client";

import { useState, type FormEvent } from "react";
import { CONTACT, ENQUIRY_TYPES, type EnquiryType } from "@/data/company";
import { validateEnquiry, type EnquiryErrors } from "@/lib/enquiry";
import { ArrowRight } from "../ui/Icons";
import styles from "./ContactSection.module.css";

interface ContactFormProps {
  defaultEnquiryType?: EnquiryType;
  defaultMessage?: string;
}

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent"; message: string }
  | { kind: "unconfigured"; message: string }
  | { kind: "error"; message: string };

export function ContactForm({ defaultEnquiryType = "Product Enquiry", defaultMessage = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultEnquiryType);
  const [message, setMessage] = useState(defaultMessage);
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const check = validateEnquiry({ name, email, phone, enquiryType, message, website });
    if (!check.ok) {
      setErrors(check.errors);
      setStatus({ kind: "error", message: "Please check the highlighted fields before submitting." });
      return;
    }

    setErrors({});
    setStatus({ kind: "submitting" });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, enquiryType, message, website }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
        errors?: EnquiryErrors;
      };

      if (res.ok && data.ok) {
        setStatus({
          kind: "sent",
          message: data.message ?? "Your enquiry has been delivered to the THANOS team.",
        });
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        return;
      }

      if (res.status === 503 && data.code === "NOT_CONFIGURED") {
        setStatus({
          kind: "unconfigured",
          message:
            data.message ??
            "Online form delivery is not connected on this server yet. Please contact us directly via email or phone.",
        });
        return;
      }

      if (data.errors) setErrors(data.errors);
      setStatus({
        kind: "error",
        message: data.message ?? "We could not submit your enquiry right now. Please try email or phone instead.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error while sending your enquiry. Please email sales@thanos.in or call us directly.",
      });
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Enquiry form">
      {/* Honeypot field for basic spam filtering */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field blank</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-name">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
          />
          {errors.name ? <p id="err-name" className={styles.fieldError}>{errors.name}</p> : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="enquiry-email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email ? <p id="err-email" className={styles.fieldError}>{errors.email}</p> : null}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-phone">Phone Number</label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "err-phone" : undefined}
          />
          {errors.phone ? <p id="err-phone" className={styles.fieldError}>{errors.phone}</p> : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="enquiry-type">
            Enquiry Type <span aria-hidden="true">*</span>
          </label>
          <select
            id="enquiry-type"
            name="enquiryType"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
            aria-invalid={!!errors.enquiryType}
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.enquiryType ? <p className={styles.fieldError}>{errors.enquiryType}</p> : null}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="enquiry-message">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          required
          placeholder="Share your mission requirements, platform of interest, payload or timeline..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "err-message" : undefined}
        />
        {errors.message ? <p id="err-message" className={styles.fieldError}>{errors.message}</p> : null}
      </div>

      <div className={styles.submitRow}>
        <button type="submit" className="btn btn--primary" disabled={status.kind === "submitting"}>
          {status.kind === "submitting" ? "Sending..." : "Submit Enquiry"}
          <ArrowRight />
        </button>
        <p className={styles.note}>We respond to all technical and commercial enquiries from Hyderabad, India.</p>
      </div>

      {status.kind !== "idle" && status.kind !== "submitting" ? (
        <div
          role="status"
          aria-live="polite"
          className={`${styles.banner} ${
            status.kind === "sent" ? styles.bannerOk : status.kind === "unconfigured" ? styles.bannerInfo : styles.bannerErr
          }`}
        >
          <p>{status.message}</p>
          {status.kind === "unconfigured" ? (
            <p className={styles.bannerLinks}>
              Direct email:{" "}
              <a href={`mailto:${CONTACT.salesEmail}`}>{CONTACT.salesEmail}</a> ·{" "}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> · Phone:{" "}
              <a href={`tel:${CONTACT.phones[0].tel}`}>{CONTACT.phones[0].display}</a>
            </p>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}