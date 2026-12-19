// Multi-format collaboration proof: teaching, speaking, media, and what a manager said.
const items = [
  {
    title: 'Curriculum and mentoring',
    body: 'Designed an AI and XR curriculum from scratch for 15+ students and faculty, and ran weekly knowledge-transfer sessions so 3 graduate students could own features on their own.',
  },
  {
    title: 'Demos and talks',
    body: 'Presented a live platform demo to former Macy’s CEO Terry Lundgren, and shared project outcomes at the Westmont College 2024 Impact Conference.',
  },
  {
    title: 'En la Nube podcast',
    body: 'Host and producer of a bilingual AI and cybersecurity podcast for Hispanic and border-region communities, using AI dubbing for Spanish and English delivery.',
  },
];

const TeachingVoice = () => (
  <section id="teaching" className="dm-section dm-band" aria-labelledby="teach-heading">
    <div className="dm-wrap">
      <h2 id="teach-heading" className="dm-h2" style={{ marginBottom: 16 }}>Teaching and voice</h2>
      <p className="dm-lede" style={{ marginBottom: 56 }}>
        The work only lands if the people around it can use it, so I teach, demo and explain it in whatever format the
        room needs.
      </p>

      <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
        <figure style={{ margin: 0 }}>
          <blockquote className="dm-display" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)', lineHeight: 1.08, fontWeight: 700 }}>
            “What you’re producing is phenomenal. It looks fantastic and the whole project has just reached such a higher
            state of the art. You are an artist at what you do!”
          </blockquote>
          <figcaption className="dm-meta" style={{ marginTop: 20, fontSize: '1rem' }}>
            Ash Black, my manager, after watching me work on the Lundgren Retail XR Lab
          </figcaption>
        </figure>

        <dl className="space-y-8">
          {items.map(({ title, body }) => (
            <div key={title} style={{ borderLeft: '3px solid var(--plum-line)', paddingLeft: 20 }}>
              <dt style={{ color: 'var(--ink)', fontWeight: 700, fontSize: '1.1rem', marginBottom: 6 }}>{title}</dt>
              <dd style={{ margin: 0 }}>{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default TeachingVoice;
