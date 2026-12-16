import { useEffect, useState } from 'react';
import PageMeta from '../components/PageMeta';

const PILLARS = [
  { id: 'sys-01', code: 'SYS-01', title: 'Software & Firmware Integration', overview: 'Flight-control firmware, embedded interfaces and mission software are integrated as one system so aircraft behaviour, payload control and operator workflows remain consistent in the field.', points: ['Embedded flight-control and subsystem firmware', 'Payload, sensor and communications interfaces', 'Mission software integration and field configuration'], schematic: 'firmware' },
  { id: 'sys-02', code: 'SYS-02', title: 'AI Autonomy Stack', overview: 'Autonomy development focuses on practical mission assistance: planning, navigation support and onboard decision logic that can be validated against real operating constraints.', points: ['Mission planning and assisted autonomous modes', 'Perception and navigation research', 'Control logic designed for operator oversight'], schematic: 'autonomy' },
  { id: 'sys-03', code: 'SYS-03', title: 'Modular Payloads', overview: 'Airframes are designed around payload interfaces that allow sensors and mission equipment to be integrated without rebuilding the whole platform.', points: ['Mission-specific payload integration', 'Electrical and data interface discipline', 'Mechanical mounting and service access'], schematic: 'payload' },
  { id: 'sys-04', code: 'SYS-04', title: 'Advanced Materials & Composites', overview: 'Structural design balances stiffness, weight and manufacturability using composites and aerospace-grade metals suited to demanding operating conditions.', points: ['Composite airframe structures', 'Weight-aware structural engineering', 'Material and process selection for field durability'], schematic: 'materials' },
  { id: 'sys-05', code: 'SYS-05', title: 'Electronic Warfare Resilience', overview: 'Research priorities address navigation and communications reliability in contested or degraded environments through resilient system design.', points: ['Anti-jamming and anti-spoofing research priorities', 'Navigation resilience and fallback strategies', 'Operational awareness of RF conditions'], schematic: 'ew' },
  { id: 'sys-06', code: 'SYS-06', title: 'High Performance Platforms', overview: 'Platform engineering targets stable performance across payload, endurance, altitude and temperature constraints relevant to Indian deployment conditions.', points: ['Endurance and payload performance balancing', 'Operation across demanding environmental conditions', 'Flight testing and validation for reliability'], schematic: 'performance' },
  { id: 'sys-07', code: 'SYS-07', title: 'Advanced Battery Technologies', overview: 'Energy systems are selected and managed for usable endurance, safe charging and predictable performance in real field temperatures.', points: ['Energy-density and endurance considerations', 'Thermal and charging management', 'Reliable power delivery to propulsion and avionics'], schematic: 'battery' },
  { id: 'sys-08', code: 'SYS-08', title: 'Swarm Systems', overview: 'Multi-aircraft coordination is a research direction focused on scalable mission operations with clear operator control and safety boundaries.', points: ['Coordinated multi-UAV mission concepts', 'Distributed communication and control research', 'Operator-supervised scalable operations'], schematic: 'swarm' },
];

function Schematic({ kind }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: '1.2', vectorEffect: 'non-scaling-stroke' };
  const accent = { ...common, stroke: '#D95D24' };
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={`${kind} technical schematic`} className="pillar-schematic">
      <rect x="0.5" y="0.5" width="319" height="179" fill="none" stroke="rgba(255,255,255,0.08)" />
      <g opacity="0.45">
        {[40,80,120,160,200,240,280].map((x)=><line key={x} x1={x} y1="0" x2={x} y2="180" stroke="rgba(255,255,255,0.05)" />)}
        {[36,72,108,144].map((y)=><line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,0.05)" />)}
      </g>
      {kind === 'firmware' && (<g {...common}><rect x="110" y="55" width="100" height="70" rx="1"/><rect x="40" y="35" width="36" height="20"/><rect x="40" y="80" width="36" height="20"/><rect x="40" y="125" width="36" height="20"/><rect x="244" y="35" width="36" height="20"/><rect x="244" y="80" width="36" height="20"/><rect x="244" y="125" width="36" height="20"/><path d="M76 45H110M76 90H110M76 135H110M210 45H244M210 90H244M210 135H244"/><circle cx="160" cy="90" r="10" {...accent}/><path d="M160 65v15M160 100v15M135 90h15M170 90h15" {...accent}/></g>)}
      {kind === 'autonomy' && (<g {...common}><path d="M40 140 L100 90 L160 100 L220 60 L280 70"/><circle cx="40" cy="140" r="4"/><circle cx="100" cy="90" r="4"/><circle cx="160" cy="100" r="4"/><circle cx="220" cy="60" r="4"/><circle cx="280" cy="70" r="4" {...accent}/><path d="M100 90L100 140M160 100L160 140M220 60L220 140" strokeDasharray="3 3"/><path d="M30 140H290"/><rect x="210" y="50" width="20" height="20" {...accent}/></g>)}
      {kind === 'payload' && (<g {...common}><path d="M160 30v30M100 60h120M100 60v30M160 60v30M220 60v30"/><rect x="82" y="90" width="36" height="36"/><rect x="142" y="90" width="36" height="36" {...accent}/><rect x="202" y="90" width="36" height="36"/><path d="M100 126v18M160 126v18M220 126v18M80 144h160"/></g>)}
      {kind === 'materials' && (<g {...common}><path d="M50 130 L110 50 L270 50 L210 130 Z"/><path d="M50 110 L110 30 L270 30 L210 110 Z"/><path d="M50 110V130M110 30V50M270 30V50M210 110V130"/><path d="M90 130L130 70H250" {...accent}/><path d="M140 90h60M120 110h60" strokeDasharray="3 3"/></g>)}
      {kind === 'ew' && (<g {...common}><circle cx="160" cy="90" r="18"/><circle cx="160" cy="90" r="38" strokeDasharray="4 4"/><circle cx="160" cy="90" r="62" strokeDasharray="4 4"/><path d="M160 28v14M160 138v14M98 90H84M236 90h-14" {...accent}/><path d="M210 45l20-15M110 135l-20 15" /><circle cx="160" cy="90" r="4" fill="#D95D24" stroke="none"/></g>)}
      {kind === 'performance' && (<g {...common}><path d="M50 130H270"/><path d="M70 130C95 130 110 105 145 95C180 85 190 60 235 55" /><path d="M235 55l10-12M235 55l14 4" {...accent}/><path d="M70 130V70M70 70h18M70 100h18" strokeDasharray="3 3"/><circle cx="145" cy="95" r="4" {...accent}/></g>)}
      {kind === 'battery' && (<g {...common}><rect x="80" y="55" width="145" height="70" rx="1"/><rect x="225" y="78" width="14" height="24"/><path d="M115 72l-12 22h16l-10 24 30-34h-18z" {...accent}/><line x1="160" y1="55" x2="160" y2="125" strokeDasharray="3 3"/><line x1="195" y1="55" x2="195" y2="125" strokeDasharray="3 3"/></g>)}
      {kind === 'swarm' && (<g {...common}><circle cx="160" cy="90" r="8" {...accent}/><circle cx="80" cy="55" r="6"/><circle cx="240" cy="55" r="6"/><circle cx="70" cy="130" r="6"/><circle cx="250" cy="130" r="6"/><circle cx="160" cy="35" r="6"/><path d="M152 86L86 59M168 86L234 59M153 95L76 126M167 95L244 126M160 82V41"/><path d="M86 61L150 40M234 61L170 40M76 124L154 40M244 124L166 40" strokeDasharray="3 3" opacity="0.6"/></g>)}
    </svg>
  );
}

export default function Technology() {
  const [active, setActive] = useState(PILLARS[0].id);

  useEffect(() => {
    const nodes = PILLARS.map((p) => document.getElementById(p.id)).filter(Boolean);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <PageMeta
        title="Our Technology | THANOS Technologies"
        description="Explore THANOS Technologies research and engineering focus: autonomy, firmware, modular payloads, EW resilience, advanced materials, batteries and high-performance UAVs."
      />

      <section className="catalog-hero tech-hero">
        <div className="catalog-hero-inner">
          <p className="mono-label">Core Architecture</p>
          <h1>Indigenous unmanned technology stack.</h1>
          <p className="catalog-hero-copy">
            Engineering capabilities developed across airframes, flight systems, payload integration,
            manufacturing and field validation.
          </p>
        </div>
      </section>

      <section className="section tech-dossier">
        <div className="tech-dossier-layout">
          <aside className="tech-index" aria-label="System index">
            <p className="mono-label">System Index</p>
            <nav className="tech-index-nav">
              {PILLARS.map((pillar) => (
                <a key={pillar.id} href={`#${pillar.id}`} className={active === pillar.id ? 'is-active' : ''}>
                  <span className="tech-index-code">{pillar.code}</span>
                  <span className="tech-index-name">{pillar.title}</span>
                </a>
              ))}
            </nav>
          </aside>

          <div className="tech-pillars">
            {PILLARS.map((pillar) => (
              <article className="pillar-block" id={pillar.id} key={pillar.id}>
                <div className="pillar-head">
                  <p className="mono-label">{pillar.code}</p>
                  <h2>{pillar.title}</h2>
                  <p className="pillar-overview">{pillar.overview}</p>
                </div>
                <div className="pillar-body">
                  <div className="pillar-capabilities">
                    <p className="pillar-cap-label">Capability Breakdown</p>
                    <div className="pillar-cap-grid">
                      {pillar.points.map((point) => (
                        <div className="pillar-cap-item" key={point}>
                          <span className="pillar-cap-mark" aria-hidden="true"></span>
                          <p>{point}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pillar-schematic-wrap">
                    <Schematic kind={pillar.schematic} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
