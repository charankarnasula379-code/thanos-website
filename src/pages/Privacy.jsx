import PageMeta from '../components/PageMeta';
import InteriorHero from '../components/InteriorHero';

export default function Privacy() {
  return (
    <>
      <PageMeta
        title="Privacy Notice | THANOS Technologies"
        description="How THANOS Technologies handles enquiries submitted through its corporate website."
      />

      <InteriorHero label="PRIVACY" title={<>PRIVACY <span>NOTICE.</span></>}>
        How we handle information submitted through our corporate website.
      </InteriorHero>

      <section className="section prose">
        <h2>Information collected</h2>
        <p>
          When you send an enquiry, you provide your name, email address, company (if provided),
          enquiry type and message. We use this information to respond to your request and manage
          related business correspondence.
        </p>

        <h2>How enquiries are handled</h2>
        <p>
          Website enquiries are sent to the THANOS team by email. Information included in a message may
          be accessible to relevant team members and email-service providers as needed to process the
          enquiry.
        </p>

        <h2>Other services</h2>
        <p>
          Some pages include YouTube videos and links to external social-media websites. Opening those
          services may result in data processing under their own privacy policies.
        </p>

        <h2>Your choices and questions</h2>
        <p>
          To ask about an enquiry or request access, correction, or deletion of information you
          submitted, write to <a href="mailto:contact@thanos.in">contact@thanos.in</a>. Requests will be
          handled according to applicable requirements.
        </p>
        <p>This notice describes website enquiries. It may be updated as site functionality changes.</p>
      </section>
    </>
  );
}
