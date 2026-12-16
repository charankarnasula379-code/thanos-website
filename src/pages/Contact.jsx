import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { products } from '../data/products';

const FORM_VARIANTS = {
  'Platform Procurement': {
    intake: 'Procurement Intake',
    title: 'Request a platform quote.',
    intro: 'Tell us the platform role, quantity and operating conditions. We will route the request to the right technical or commercial desk.',
    briefLabel: 'Procurement brief',
    briefPlaceholder: 'Application, deployment environment, quantity, timeline and any interface requirements.',
    showProducts: true,
    fields: [
      {
        name: 'application',
        label: 'Primary application',
        placeholder: 'Surveillance, logistics, agriculture, training, other',
      },
      { name: 'quantity', label: 'Expected quantity', placeholder: 'Prototype batch or production volume' },
      {
        name: 'operatingEnvironment',
        label: 'Operating environment',
        placeholder: 'Terrain, climate, altitude, deployment constraints',
      },
    ],
  },
  'Custom UAV Design': {
    intake: 'Custom Design Intake',
    title: 'Define the mission first.',
    intro: 'Share the application and constraints. Our design team will assess architecture, integration feasibility and the next engineering step.',
    briefLabel: 'Mission outline',
    briefPlaceholder: 'What must the aircraft do, and what constraints should the design account for?',
    showProducts: false,
    fields: [
      { name: 'mission', label: 'Mission and use case', placeholder: 'Operating environment and intended application' },
      {
        name: 'performanceTargets',
        label: 'Performance targets',
        placeholder: 'Payload, endurance, range and environmental requirements',
      },
      {
        name: 'integrationConstraints',
        label: 'Integration constraints',
        placeholder: 'Sensors, communication interfaces and software requirements',
      },
      {
        name: 'volumeTimeline',
        label: 'Volumes and timeline',
        placeholder: 'Prototype quantity, production plans and schedule',
      },
    ],
  },
  'Contract Manufacturing': {
    intake: 'Manufacturing Intake',
    title: 'Send the build requirement.',
    intro: 'Provide the design package, quantities and acceptance criteria. We will review sourcing, assembly and production readiness.',
    briefLabel: 'Build brief',
    briefPlaceholder: 'Assembly scope, special processes, documentation and delivery expectations.',
    showProducts: false,
    fields: [
      { name: 'designPackage', label: 'Design package', placeholder: 'CAD files, drawings, revisions, BOM and assembly requirements' },
      { name: 'buildQuantities', label: 'Build quantities', placeholder: 'Prototype batch, target volume and production schedule' },
      {
        name: 'qualityRequirements',
        label: 'Quality requirements',
        placeholder: 'Inspection criteria, testing protocols, traceability and acceptance process',
      },
      {
        name: 'supplyArrangements',
        label: 'Supply arrangements',
        placeholder: 'Customer-supplied parts, sourcing constraints and lead times',
      },
    ],
  },
  'General Enquiry': {
    intake: 'General Enquiry',
    title: 'Start a conversation.',
    intro: 'For business, technical or partnership questions, send the context below and we will direct it to the right team.',
    briefLabel: 'Your enquiry',
    briefPlaceholder: 'Tell us what you need and how THANOS Technologies can help.',
    showProducts: false,
    fields: [
      {
        name: 'enquiryTopic',
        label: 'Enquiry subject',
        type: 'select',
        options: ['Business enquiry', 'Technical question', 'Partnership', 'Other'],
      },
    ],
  },
};

const ENQUIRY_TYPES = Object.keys(FORM_VARIANTS).map((value) => ({ value, label: value }));

const EMPTY_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  enquiry: 'Platform Procurement',
  application: '',
  quantity: '',
  operatingEnvironment: '',
  mission: '',
  performanceTargets: '',
  integrationConstraints: '',
  volumeTimeline: '',
  designPackage: '',
  buildQuantities: '',
  qualityRequirements: '',
  supplyArrangements: '',
  enquiryTopic: '',
  message: '',
  website: '',
};

function normalizeType(value) {
  if (!value) return null;
  const v = value.toLowerCase();
  if (v.includes('custom')) return 'Custom UAV Design';
  if (v.includes('manufact')) return 'Contract Manufacturing';
  if (v.includes('general')) return 'General Enquiry';
  if (v.includes('procure') || v.includes('product') || v.includes('platform') || v.includes('pricing')) {
    return 'Platform Procurement';
  }
  return null;
}

function enquiryFromParams(type, service, platform) {
  const fromService =
    service === 'custom-design'
      ? 'Custom UAV Design'
      : service === 'manufacturing'
        ? 'Contract Manufacturing'
        : normalizeType(service);
  return normalizeType(type) || fromService || (platform ? 'Platform Procurement' : EMPTY_FORM.enquiry);
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const productSlug = searchParams.get('platform') || searchParams.get('product');
  const service = searchParams.get('service');
  const typeParam = searchParams.get('type');

  const [form, setForm] = useState(() => ({
    ...EMPTY_FORM,
    enquiry: enquiryFromParams(typeParam, service, productSlug),
  }));
  const [selectedProducts, setSelectedProducts] = useState(
    productSlug && products[productSlug] ? [productSlug] : [],
  );
  const [status, setStatus] = useState({ tone: '', message: '', mailto: '' });

  const variant = FORM_VARIANTS[form.enquiry] || FORM_VARIANTS['Platform Procurement'];

  useEffect(() => {
    if (productSlug && products[productSlug]) {
      setSelectedProducts((current) => (current.includes(productSlug) ? current : [...current, productSlug]));
    }
  }, [productSlug]);

  useEffect(() => {
    const next = enquiryFromParams(typeParam, service, productSlug);
    setForm((current) => (current.enquiry === next ? current : { ...current, enquiry: next }));
  }, [typeParam, service, productSlug]);

  useEffect(() => {
    setStatus({ tone: '', message: '', mailto: '' });
  }, [form.enquiry]);

  const productReference = useMemo(
    () => selectedProducts.map((slug) => products[slug]?.name).filter(Boolean).join(', '),
    [selectedProducts],
  );

  const toggleProduct = (slug) => {
    setSelectedProducts((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
  };

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    if (form.website) return;

    const subject = `Website enquiry — ${form.enquiry}${productReference ? ` — ${productReference}` : ''}`;
    const detailLines = variant.fields
      .filter((field) => form[field.name])
      .map((field) => `${field.label}: ${form[field.name]}`);
    const lines = [
      `Name: ${form.name}`,
      `Company: ${form.company || '—'}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || '—'}`,
      `Enquiry type: ${form.enquiry}`,
      ...detailLines,
      productReference ? `Platforms: ${productReference}` : null,
      '',
      `${variant.briefLabel}:`,
      form.message,
    ].filter((line) => line !== null);

    const mailto = `mailto:contact@thanos.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = mailto;
    setStatus({
      tone: 'success',
      message: 'Your email application should open with a prepared enquiry draft. If it does not, use the draft link below or email contact@thanos.in directly.',
      mailto,
    });
  };

  return (
    <>
      <PageMeta
        title="Contact Us | THANOS Technologies"
        description="Contact THANOS Technologies for drone products, custom UAV engineering, contract manufacturing and business enquiries."
      />

      <section className="contact-page light-surface">
        <div className="contact-layout">
          <div className="contact-information">
            <p className="mono-label">Direct Enquiry</p>
            <h1>Discuss your mission requirements.</h1>
            <p className="contact-lead">
              Share your application, operating constraints and timeline. The THANOS team will respond
              with the relevant technical or commercial next step.
            </p>

            <div className="contact-ledger">
              <div className="contact-ledger-row">
                <span className="contact-ledger-label">Email</span>
                <div className="contact-ledger-value">
                  <a href="mailto:contact@thanos.in">contact@thanos.in</a>
                  <a href="mailto:sales@thanos.in">sales@thanos.in</a>
                </div>
              </div>
              <div className="contact-ledger-row">
                <span className="contact-ledger-label">Telephone</span>
                <div className="contact-ledger-value">
                  <a href="tel:+919154370050">+91 91543 70050</a>
                  <a href="tel:+919154370052">+91 91543 70052</a>
                </div>
              </div>
              <div className="contact-ledger-row">
                <span className="contact-ledger-label">Location</span>
                <div className="contact-ledger-value">
                  <p>IDA Jeedimetla, Phase VI, Hyderabad, Telangana 500055, India</p>
                </div>
              </div>
              <div className="contact-ledger-row">
                <span className="contact-ledger-label">Operating focus</span>
                <div className="contact-ledger-value">
                  <p>Defence, Agriculture, Enterprise &amp; Custom Manufacturing</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" data-enquiry={form.enquiry} onSubmit={handleSubmit}>
            <div className="form-head">
              <p className="mono-label">{variant.intake}</p>
              <h2>{variant.title}</h2>
              <p className="form-intro">{variant.intro}</p>
            </div>

            <div className="enquiry-type-tabs" role="radiogroup" aria-label="Enquiry type">
              {ENQUIRY_TYPES.map((type) => (
                <label key={type.value} className={`enquiry-type-tab${form.enquiry === type.value ? ' is-active' : ''}`}>
                  <input
                    type="radio"
                    name="enquiry"
                    value={type.value}
                    checked={form.enquiry === type.value}
                    onChange={update}
                  />
                  <span>{type.label}</span>
                </label>
              ))}
            </div>

            {variant.showProducts && productReference ? (
              <p className="form-reference">
                <span className="mono-label">Selected platform</span>
                <span>{productReference}</span>
              </p>
            ) : null}

            <div className="form-trap" aria-hidden="true">
              <label>
                Leave this field blank
                <input autoComplete="off" name="website" tabIndex={-1} value={form.website} onChange={update} />
              </label>
            </div>

            <div className="form-grid">
              <label>
                <span className="field-label">Full name</span>
                <input name="name" autoComplete="name" required value={form.name} onChange={update} />
              </label>
              <label>
                <span className="field-label">Organization</span>
                <input name="company" autoComplete="organization" value={form.company} onChange={update} />
              </label>
              <label>
                <span className="field-label">Work email</span>
                <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} />
              </label>
              <label>
                <span className="field-label">Phone number</span>
                <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} />
              </label>
            </div>

            <div className="variant-fields" key={form.enquiry}>
              <p className="variant-label">Enquiry-specific details</p>
              <div className="form-grid">
                {variant.fields.map((field) => (
                  <label key={field.name}>
                    <span className="field-label">{field.label}</span>
                    {field.type === 'select' ? (
                      <select name={field.name} value={form[field.name]} onChange={update}>
                        <option value="" disabled>Select a subject</option>
                        {field.options.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        name={field.name}
                        value={form[field.name]}
                        onChange={update}
                        placeholder={field.placeholder}
                      />
                    )}
                  </label>
                ))}
              </div>
            </div>

            {variant.showProducts ? (
              <fieldset className="product-chips">
                <legend className="field-label">Platforms of interest (optional)</legend>
                <div className="chip-grid">
                  {Object.values(products).map((item) => (
                    <button
                      key={item.slug}
                      className="chip"
                      type="button"
                      aria-pressed={selectedProducts.includes(item.slug)}
                      onClick={() => toggleProduct(item.slug)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : null}

            <label>
              <span className="field-label">{variant.briefLabel}</span>
              <textarea name="message" rows="7" required value={form.message} onChange={update} placeholder={variant.briefPlaceholder} />
            </label>

            <p className="form-note">
              Submitting opens your email application with a prepared draft to <a href="mailto:contact@thanos.in">contact@thanos.in</a>.
            </p>

            <div className="form-actions">
              <button className="btn btn-primary" type="submit">Submit enquiry</button>
              <span className="form-note subtle">No marketing list. Direct technical/commercial response.</span>
            </div>

            <p aria-live="polite" className={`form-status${status.tone ? ` ${status.tone}` : ''}`} role="status">
              {status.message}
              {status.mailto ? <> <a className="form-status-link" href={status.mailto}>Open email draft</a></> : null}
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
