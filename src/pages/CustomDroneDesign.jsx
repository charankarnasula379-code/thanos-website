import PageMeta from '../components/PageMeta';
import ServicePage from '../components/ServicePage';

const STEPS = [
  { title: 'Discovery', copy: 'Application, payload, endurance and deployment constraints' },
  { title: 'Concept Engineering', copy: 'Architecture, integration feasibility and design proposals' },
  { title: 'Prototype & Integration', copy: 'Airframe, electronics, software and payload integration' },
  { title: 'Validation', copy: 'Testing, iteration and agreed project handover' },
];

const REQUIREMENTS = [
  {
    title: 'Mission and use case',
    copy: 'Operating environment, intended application and deployment goals',
  },
  { title: 'Performance targets', copy: 'Payload, endurance, range and environmental requirements' },
  {
    title: 'Integration constraints',
    copy: 'Sensors, communication interfaces and software requirements',
  },
  { title: 'Volumes and timeline', copy: 'Prototype quantity, production plans and schedule' },
];

const GALLERY = [
  { src: '/assets/custom-hexacopter-folded.webp', caption: 'Custom Hexacopter — Folded Configuration' },
  { src: '/assets/custom-hexacopter-open.webp', caption: 'Custom Hexacopter — Open Configuration' },
];

export default function CustomDroneDesign() {
  return (
    <>
      <PageMeta
        title="Custom Drone Design | THANOS Technologies"
        description="THANOS Technologies — Custom Drone Design. Application-specific UAV design, development, prototyping and integration."
      />
      <ServicePage
        label="ENGINEERING SERVICES / CUSTOM DEVELOPMENT"
        title="CUSTOM DRONE DESIGN"
        intro="Application-specific UAV design, development, prototyping and integration, tailored to defined mission requirements."
        image="/assets/design-lab-concept.webp"
        imageAlt="Conceptual engineering visual — not a photograph of THANOS premises"
        steps={STEPS}
        requirements={REQUIREMENTS}
        gallery={GALLERY}
      />
    </>
  );
}
