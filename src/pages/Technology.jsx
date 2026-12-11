import PageMeta from '../components/PageMeta';
import InteriorHero from '../components/InteriorHero';

const TECH = [
  {
    title: 'Software & Firmware Integration',
    copy: 'Flight systems, firmware and mission software integration.',
    points: ['Embedded firmware and flight control', 'Payload and component interfaces', 'Mission application integration'],
    image: '/assets/v11-tech-software.webp',
  },
  {
    title: 'AI Autonomy Stack',
    copy: 'Autonomy, mission planning and intelligent platform operations.',
    points: ['Mission autonomy and planning', 'Perception and navigation', 'Adaptive control research'],
    image: '/assets/v11-tech-autonomy.webp',
  },
  {
    title: 'Modular Payloads',
    copy: 'Adaptable platforms with application-specific payload integration.',
    points: ['Mission-specific payload integration', 'Electrical and data interfaces', 'Modular design principles'],
    image: '/assets/v11-tech-payloads.webp',
  },
  {
    title: 'Advanced Materials & Composites',
    copy: 'Lightweight structural design and advanced composite engineering.',
    points: ['Advanced composite structures', 'Lightweight engineering', 'Material and process research'],
    image: '/assets/v11-tech-materials.webp',
  },
  {
    title: 'Electronic Warfare Resilience',
    copy: 'Research priorities include anti-spoofing, anti-jamming and visual navigation.',
    points: ['Anti-jamming research', 'Anti-spoofing priorities', 'Visual navigation research'],
    image: '/assets/v11-tech-ew.webp',
  },
  {
    title: 'High Performance',
    copy: 'High Performance in difficult conditions - High Altitude, Extreme Temperatures, Long Endurance',
    points: ['High altitude', 'Extreme temperatures', 'Long endurance'],
    image: '/assets/high-performance-hybrid-vtol-icy.webp',
  },
  {
    title: 'Advanced Battery Technologies',
    copy: 'Energy density, long life and reliable operation in extreme temperatures.',
    points: ['Energy-density research', 'Thermal and environmental resilience', 'Reliable power delivery'],
    image: '/assets/v11-tech-batteries.webp',
  },
  {
    title: 'Swarm Systems',
    copy: 'Intelligent coordination of multiple UAVs and scalable mission operations.',
    points: ['Coordinated multi-UAV operations', 'Collaborative mission research', 'Distributed autonomy priorities'],
    image: '/assets/v11-tech-swarm.webp',
  },
];

export default function Technology() {
  return (
    <>
      <PageMeta
        title="Our Technology | THANOS Technologies"
        description="Explore THANOS Technologies research and engineering focus: autonomy, firmware, modular payloads, EW resilience, advanced materials, batteries and high-performance UAVs."
      />

      <InteriorHero label="OUR TECHNOLOGY" title={<>ENGINEERING <span>THE FUTURE.</span></>}>
        Explore our engineering focus areas and technology roadmap, from current integration
        capabilities to next-generation unmanned systems research and development.
      </InteriorHero>

      <section className="section editorial-body technology-page">
        <div className="section-label">TECHNOLOGY FOCUS / RESEARCH PRIORITIES</div>

        <div className="technology-rows">
          {TECH.map((item, index) => {
            const number = String(index + 1).padStart(2, '0');
            return (
              <article className="technology-row" id={`technology-${index + 1}`} key={item.title}>
                <div className="technology-copy">
                  <div className="technology-kicker">
                    {number} / 08&nbsp;&nbsp; ENGINEERING FOCUS
                  </div>
                  <h2>{item.title}</h2>
                  <p>{item.copy}</p>
                  <div className="technology-points">
                    {item.points.map((point, pointIndex) => (
                      <div key={point}>
                        <span>{String(pointIndex + 1).padStart(2, '0')}</span>
                        {point}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="technology-art">
                  <img src={item.image} alt={`Technical visualization of ${item.title}`} loading="lazy" />
                  <div className="technology-art-caption">
                    TECHNOLOGY &amp; INNOVATION&nbsp;&nbsp; / &nbsp;&nbsp;{number}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
