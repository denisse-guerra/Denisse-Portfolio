import { Link } from 'react-router-dom';

// The three things the whole site should prove, each tied to the project that shows it best.
const pillars = [
  {
    title: 'Earned perspective',
    claim: "I've seen where systems fail people, so I design for that first.",
    proof: 'Protected patient health data from prompt injection with an air-gapped vault and a local threat-detection agent.',
    link: { label: 'PHI Ingestion Agent', to: '/projects/phi-ingestion-agent' },
  },
  {
    title: 'Creative thinking',
    claim: 'When the obvious path is too slow or unsafe, I find the unusual one.',
    proof: 'Turned a research facility into a real-time digital twin, then reused its terrain to train a humanoid robot in simulation before physical deployment.',
    link: { label: 'Biosphere 2 Digital Twin', to: '/projects/biosphere-digital-twin' },
  },
  {
    title: 'Collaboration across formats',
    claim: 'I translate between engineers, researchers, clients and executives, in code, demos, curriculum and media.',
    proof: 'Primary liaison to a college research team, then presented the finished lab live to former Macy’s CEO Terry Lundgren.',
    link: { label: 'Lundgren Retail XR Lab', to: '/projects/lundgren-retail-xr' },
  },
];

const HowIWork = () => (
  <section id="how-i-work" className="dm-section dm-band" aria-labelledby="how-heading">
    <div className="dm-wrap">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]" style={{ marginBottom: 56 }}>
        <h2 id="how-heading" className="dm-h2">How I work</h2>
        <div className="space-y-4 dm-lede">
          <p>
            I've worked with clients in many different industries, from biotechnology to retail. Each project has given
            me the chance to learn how another field works, and to bring my own perspective into it.
          </p>
          <p>
            I'm building a career that evolves with me. I learn what I enjoy, discover what I'm capable of, and create
            opportunities without waiting to be chosen.
          </p>
        </div>
      </div>

      <div className="dm-rows">
        {pillars.map(({ title, claim, proof, link }) => (
          <div key={title} className="dm-row">
            <h3 className="dm-h3" style={{ color: 'var(--ink)' }}>{title}</h3>
            <p style={{ color: 'var(--ink)', fontSize: '1.2rem', fontWeight: 600, lineHeight: 1.45 }}>{claim}</p>
            <div>
              <p style={{ marginBottom: 12 }}>{proof}</p>
              <Link to={link.to} className="dm-link-explore">See it in {link.label}</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowIWork;
