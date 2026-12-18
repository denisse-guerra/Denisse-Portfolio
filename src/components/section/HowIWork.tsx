import { Link } from 'react-router-dom';
import { Compass, Lightbulb, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors } from '../../hooks/useThemeColors';

// The three things the whole site should prove, each tied to the case study that shows it best.
const pillars = [
  {
    icon: Compass,
    title: 'Earned perspective',
    claim: "I've seen where systems fail people, so I design for that first.",
    proof: 'Protected patient health data from prompt injection with an air-gapped vault and a local threat-detection agent.',
    link: { label: 'PHI Ingestion Agent', to: '/projects/phi-ingestion-agent' },
  },
  {
    icon: Lightbulb,
    title: 'Creative thinking',
    claim: 'When the obvious path is too slow or unsafe, I find the unusual one.',
    proof: 'Turned a research facility into a real-time digital twin, then reused its terrain to train a humanoid robot in simulation before physical deployment.',
    link: { label: 'Biosphere 2 Digital Twin', to: '/projects/biosphere-digital-twin' },
  },
  {
    icon: Users,
    title: 'Collaboration across formats',
    claim: 'I translate between engineers, researchers, clients and executives, in code, demos, curriculum and media.',
    proof: 'Primary liaison to a college research team, then presented the finished lab live to former Macy’s CEO Terry Lundgren.',
    link: { label: 'Lundgren Retail XR Lab', to: '/projects/lundgren-retail-xr' },
  },
];

const HowIWork = () => {
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();
  const bodyColor = isDarkMode ? themeColors.colors.dark[200] : themeColors.colors.dark[600];
  const accent = isDarkMode ? themeColors.colors.pink[300] : themeColors.colors.pink[500];

  return (
    <section
      id="how-i-work"
      className="py-16 relative"
      style={{ background: themeColors.background.sections?.about || themeColors.background.gradient }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: isDarkMode ? themeColors.colors.white : themeColors.colors.pink[500] }}>
          How I work
        </h2>
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3 text-lg" style={{ color: bodyColor }}>
          <p>
            I've worked with clients in many different industries, from biotechnology to retail. Each project has
            given me the chance to learn how another field works, and to bring my own perspective into it.
          </p>
          <p>
            I'm building a career that evolves with me. I learn what I enjoy, discover what I'm capable of, and create
            opportunities without waiting to be chosen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map(({ icon: Icon, title, claim, proof, link }) => (
            <Card
              key={title}
              className="flex flex-col"
              style={{ backgroundColor: themeColors.card.background, border: `1px solid ${themeColors.card.border}` }}
            >
              <CardHeader className="pb-2">
                <Icon className="h-7 w-7 mb-2" style={{ color: accent }} aria-hidden="true" />
                <CardTitle className="text-xl" style={{ color: accent }}>{title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-1 gap-3">
                <p className="font-semibold" style={{ color: isDarkMode ? themeColors.colors.white : themeColors.colors.dark[800] }}>
                  {claim}
                </p>
                <p className="text-sm" style={{ color: bodyColor }}>{proof}</p>
                <Link to={link.to} className="mt-auto text-sm font-semibold underline-offset-4 hover:underline" style={{ color: accent }}>
                  See it in {link.label} →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowIWork;
