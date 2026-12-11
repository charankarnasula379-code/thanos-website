import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import InteriorHero from '../components/InteriorHero';
import { products } from '../data/products';

const SOCIAL = [
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCD-fUcv3tMoiZTvqjX5cJWQ' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/thanostechnologies/' },
  { label: 'Facebook', href: 'https://www.facebook.com/thanostechnologies/' },
  { label: 'Instagram', href: 'https://www.instagram.com/thanosdrones/' },
  { label: 'X / Twitter', href: 'https://x.com/thanosindia' },
];

const ENQUIRY_TYPES = ['Products', 'Custom Drone Design', 'Contract Manufacturing', 'Other'];

const EMPTY_FORM = {
  name: '',
  email: '',
  company: '',
  enquiry: 'Products',
  message: '',
  consent: false,
  website: '',
};

function ContactIcon({ type }) {
  if (type === 'email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="m3.5 6.5 8.5 6 8.5-6" />
      </svg>
    );
  }
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.6 3.5 9 3l1.8 4.4-2 1.5a13 13 0 0 0 6.3 6.3l1.5-2L21 15l-.5 2.4a2 2 0 0 1-2.2 1.6C10.6 18 6 13.4 5 5.7a2 2 0 0 1 1.6-2.2Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const productSlug = searchParams.get('product');
  const product = productSlug ? products[productSlug] : null;

  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState({ tone: '', message: '', mailto: '' });

  const productReference = useMemo(() => (product ? product.name : ''), [product]);

  const update = (event) => {
    const { name, type, value, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    if (form.website) return; // honeypot

    const subject = `Website enquiry — ${form.enquiry}${productReference ? ` — ${productReference}` : ''}`;
    const lines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company ? `Company: ${form.company}` : null,
      `Enquiry type: ${form.enquiry}`,
      productReference ? `Platform: ${productReference}` : null,
      '',
      form.message,
    ].filter((line) => line !== null);

    const mailto = `mailto:contact@thanos.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      lines.join('\n'),
    )}`;

    window.location.href = mailto;

    setStatus({
      tone: 'success',
      message:
        'Your email app should now open with the enquiry ready to send. If nothing opens, use the draft link below or email contact@thanos.in directly.',
      mailto,
    });
  };

  return (
    <>
      <PageMeta
        title="Contact Us | THANOS Technologies"
        description="Contact THANOS Technologies for drone products, custom UAV engineering, contract manufacturing and business enquiries."
      />

      <InteriorHero label="CONTACT THANOS" title={<>LET&apos;S BUILD <span>WHAT&apos;S NEXT.</span></>}>
        Connect with our team for product enquiries, custom design programmes or contract manufacturing
        opportunities.
      </InteriorHero>

      <section className="connect-strip">
        <div>
          <div className="section-label">CONNECT WITH THANOS</div>
          <h2>LET&apos;S BUILD WHAT&apos;S NEXT.</h2>
          <p>Talk to us about unmanned aerial platforms, custom engineering, or contract manufacturing.</p>
        </div>
        <img
          className="contact-aerial"
          src="/assets/contact-us-aerial.webp"
          alt="THANOS agricultural drone fleet and team in an outdoor demonstration"
        />
      </section>

      <section className="section contact-layout">
        <div className="contact-information">
          <h2>
            GET IN <span>TOUCH.</span>
          </h2>

          <div className="contact-method">
            <div className="contact-method-icon">
              <ContactIcon type="email" />
            </div>
            <div>
              <h3>Email Us</h3>
              <a href="mailto:contact@thanos.in">contact@thanos.in</a>
              <a href="mailto:sales@thanos.in">sales@thanos.in</a>
            </div>
          </div>

          <div className="contact-method">
            <div className="contact-method-icon">
              <ContactIcon type="phone" />
            </div>
            <div>
              <h3>Call Us</h3>
              <a href="tel:+919154370050">+91 91543 70050</a>
              <a href="tel:+919154370052">+91 91543 70052</a>
            </div>
          </div>

          <div className="contact-method">
            <div className="contact-method-icon">
              <ContactIcon type="pin" />
            </div>
            <div>
              <h3>Visit Us</h3>
              <p>IDA Jeedimetla, Phase VI, Hyderabad, Telangana 500055, India</p>
            </div>
          </div>

          <div className="contact-social">
            <h3>Connect on Social Media</h3>
            <div className="contact-social-grid">
              {SOCIAL.map((item) => (
                <a key={item.label} href={item.href} rel="noopener noreferrer" target="_blank">
                  {item.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {productReference ? (
            <p className="form-reference">
              <span className="section-label">ENQUIRY REFERENCE</span>
              {productReference}
            </p>
          ) : null}

          <div className="form-trap" aria-hidden="true">
            <label>
              Leave this field blank
              <input
                autoComplete="off"
                name="website"
                tabIndex={-1}
                value={form.website}
                onChange={update}
              />
            </label>
          </div>

          <label>
            Name
            <input name="name" autoComplete="name" required value={form.name} onChange={update} />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={update}
            />
          </label>

          <label>
            Company
            <input name="company" autoComplete="organization" value={form.company} onChange={update} />
          </label>

          <label>
            Enquiry type
            <select name="enquiry" value={form.enquiry} onChange={update}>
              {ENQUIRY_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>

          <label>
            Message
            <textarea name="message" rows="6" required value={form.message} onChange={update} />
          </label>

          <label className="form-consent">
            <input
              name="consent"
              type="checkbox"
              required
              checked={form.consent}
              onChange={update}
            />{' '}
            <span>
              I agree to be contacted regarding this enquiry and have read the{' '}
              <Link to="/privacy-policy">Privacy Notice</Link>.
            </span>
          </label>

          <p className="form-note">
            This form composes an email in your mail application addressed to contact@thanos.in.
          </p>

          <button className="btn btn-primary" type="submit">
            Send enquiry ↗
          </button>

          <p
            aria-live="polite"
            className={`form-status${status.tone ? ` ${status.tone}` : ''}`}
            role="status"
          >
            {status.message}
            {status.mailto ? (
              <>
                {' '}
                <a className="form-status-link" href={status.mailto}>
                  Open email draft ↗
                </a>
              </>
            ) : null}
          </p>
        </form>
      </section>
    </>
  );
}
