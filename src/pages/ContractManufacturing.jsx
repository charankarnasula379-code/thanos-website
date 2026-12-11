import PageMeta from '../components/PageMeta';
import ServicePage from '../components/ServicePage';

const STEPS = [
  {
    title: 'Requirements Review',
    copy: 'BOM, drawings, quantities, component sourcing and delivery expectations',
  },
  {
    title: 'Production Planning',
    copy: 'Assembly instructions, supply chain readiness and quality checkpoints',
  },
  { title: 'Build & Integration', copy: 'Platform and subsystem assembly, integration and documentation' },
  {
    title: 'Quality & Handover',
    copy: 'Inspection, agreed testing, acceptance records and delivery',
  },
];

const REQUIREMENTS = [
  {
    title: 'Design package',
    copy: 'CAD files, drawings, revisions, BOM and assembly requirements',
  },
  {
    title: 'Build quantities',
    copy: 'Prototype batch, target volume, production schedule and lead times',
  },
  {
    title: 'Quality requirements',
    copy: 'Inspection criteria, testing protocols, traceability and acceptance process',
  },
  {
    title: 'Supply arrangements',
    copy: 'Customer-supplied vs procured parts, tooling and commercial scope',
  },
];

export default function ContractManufacturing() {
  return (
    <>
      <PageMeta
        title="Contract Manufacturing | THANOS Technologies"
        description="THANOS Technologies — Contract Manufacturing. UAV and subsystem assembly, manufacturing integration, testing and production support."
      />
      <ServicePage
        label="ENGINEERING SERVICES / MANUFACTURING"
        title="CONTRACT MANUFACTURING"
        intro="UAV and subsystem assembly, manufacturing integration, testing and production support to agreed design and quality requirements."
        image="/assets/manufacturing-lab-concept.webp"
        imageAlt="Conceptual engineering visual — not a photograph of THANOS premises"
        steps={STEPS}
        requirements={REQUIREMENTS}
      />
    </>
  );
}
