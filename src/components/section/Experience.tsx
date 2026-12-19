
const Experience = () => {
  const experiences = [
    {
      title: "Network Security Engineer & AI Engineer",
      company: "Aeonic AI (independent contract)",
      location: "Remote",
      period: "January 2026 - Present",
      summary: "Kept a health-data platform's patient records and AI systems safe from outside access and prompt injection.",
      description: [
        "Eliminated unauthorized access risk to PHI data by architecting zero-trust three-tier VLAN network with air-gapped LUKS-encrypted vault via OPNsense and MikroTik",
        "Built internal PKI from scratch by establishing Certificate Authority on Ubuntu to sign and deploy SSL/TLS certificates for secure application hosting",
        "Protected RAG embedding servers from prompt injection by engineering SGID-enforced file permissions on untrusted edge-layer data ingestion pipeline",
        "Achieved 10GbE inference throughput while eliminating external exposure by designing host-only 'Private Hallway' bridge isolating NVIDIA nodes within hypervisor"
      ]
    },
    {
      title: "Lead XR Developer",
      company: "Aeonic AI (independent contract)",
      location: "Remote",
      period: "January 2026 - Present",
      summary: "Led the XR work that took the Biosphere 2 digital twin from research project to a commercial proposal.",
      description: [
        "Delivered state-wide media coverage by spearheading pioneer XR implementation of Biosphere 2 using Unreal Engine 5 real-time spatial rendering",
        "Achieved 88-130 fps performance on massive point cloud datasets by optimizing E57 geospatial data through Octree-based budgeting and clipping volumes",
        "Trained humanoid robot for physical deployment by building sim-to-real AI environment in NVIDIA Isaac Sim integrating Biosphere 2 terrain",
        "Scaled digital twin concept into commercial product by co-authoring Biosphere 3 technical framework and proposal"
      ]
    },
    {
      title: "XR Development Lead",
      company: "UArizona ICDI — AI Core",
      location: "Tucson, AZ",
      period: "June 2025 - December 2025",
      summary: "Ran every XR project at AI Core, aligning engineers, researchers and academic partners on one plan.",
      description: [
        "Directed all XR project lifecycles at AI Core by coordinating cross-functional requirements between engineering, research, and academic stakeholders",
        "Established technical foundation for Biosphere 3 by initiating Biosphere 2 Digital Twin scope, architecture, and pipeline development",
        "Delivered immersive regional tourism VR for Pima County by developing stereoscopic experiences of Air & Space Museum and landmarks",
        "Accelerated product pipelines by researching and implementing Gaussian Splatting and photogrammetric workflows across active projects"
      ]
    },
    {
      title: "XR Developer & AI Instructor",
      company: "UArizona ICDI — AI Core",
      location: "Tucson, AZ",
      period: "October 2024 - June 2025",
      summary: "Taught and built at once: trained students, faculty and grad students while delivering a client lab for the College of Human Ecology.",
      description: [
        "Upskilled 15+ students and faculty in production GenAI workflows by designing AI & XR curriculum covering LLM integration and 3D scanning from scratch",
        "Enabled independent feature ownership by leading weekly knowledge-transfer sessions training 3 graduate students in XR, RAG pipelines, and rapid prototyping",
        "Delivered full digital twin of Lundgren Consumer Sciences Lab by serving as primary technical liaison to College of Human Ecology",
        "Demonstrated C-suite communication capability by presenting live platform demo to former Macy's CEO Terry Lundgren under high-stakes conditions"
      ]
    },
    {
      title: "Artificial Intelligence Intern",
      company: "UArizona AI Core / ICDI",
      location: "Tucson, AZ",
      period: "May 2024 - September 2024",
      summary: "Shipped digital twin environments used by 50+ collaborators and presented the results at the Westmont College Impact Conference.",
      description: [
        "Shipped 4 production digital twin environments to 50+ collaborators by integrating generative AI, photogrammetry, and LiDAR in agile cycles",
        "Delivered custom AI solutions across research contexts by implementing GPTs and agent architectures via OpenAI API with prompt engineering",
        "Presented project outcomes at Westmont College 2024 Impact Conference in Santa Barbara, CA"
      ]
    },
    {
      title: "Podcast Host & Producer",
      company: "En la Nube",
      location: "Independent, bilingual",
      period: "2024 - Present",
      summary: "Explaining AI and security to the communities they affect most, in Spanish and English.",
      description: [
        "Bridged technical literacy gaps for underserved audiences by producing bilingual AI/cybersecurity podcast using AI dubbing for simultaneous Spanish-English delivery",
        "Focused content on direct societal impact of emerging technology on Hispanic and border region communities"
      ]
    }
  ];

  return (
    <section id="experience" className="dm-section" aria-labelledby="exp-heading">
      <div className="dm-wrap">
        <h2 id="exp-heading" className="dm-h2" style={{ marginBottom: 48 }}>Experience</h2>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {experiences.map((exp) => (
            <li key={exp.title + exp.period} className="dm-timeline-item">
              <div className="dm-meta">
                <p style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>{exp.period}</p>
                <p>{exp.location}</p>
              </div>
              <div style={{ maxWidth: '72ch' }}>
                <h3 className="dm-h3">{exp.title}</h3>
                <p style={{ color: 'var(--ink-mute)', fontWeight: 600, margin: '4px 0 14px' }}>{exp.company}</p>
                <p style={{ color: 'var(--ink)', fontSize: '1.1rem', fontWeight: 600, marginBottom: 14 }}>{exp.summary}</p>
                <ul className="space-y-2" style={{ paddingLeft: 18, listStyle: 'disc' }}>
                  {exp.description.map((item) => (
                    <li key={item} style={{ fontSize: '0.95rem' }}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
