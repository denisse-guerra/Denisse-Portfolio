import { GraduationCap, Mic, Presentation, Quote } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors } from '../../hooks/useThemeColors';

// Multi-format collaboration proof: teaching, speaking, media, and what a manager said.
const items = [
  {
    icon: GraduationCap,
    title: 'Curriculum and mentoring',
    body: 'Designed an AI and XR curriculum from scratch for 15+ students and faculty, and ran weekly knowledge-transfer sessions so 3 graduate students could own features on their own.',
  },
  {
    icon: Presentation,
    title: 'Demos and talks',
    body: 'Presented a live platform demo to former Macy’s CEO Terry Lundgren, and shared project outcomes at the Westmont College 2024 Impact Conference.',
  },
  {
    icon: Mic,
    title: 'En la Nube podcast',
    body: 'Host and producer of a bilingual AI and cybersecurity podcast for Hispanic and border-region communities, using AI dubbing for Spanish and English delivery.',
  },
];

const TeachingVoice = () => {
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();
  const bodyColor = isDarkMode ? themeColors.colors.dark[200] : themeColors.colors.dark[600];
  const accent = isDarkMode ? themeColors.colors.pink[300] : themeColors.colors.pink[500];

  return (
    <section
      id="teaching"
      className="py-16 relative"
      style={{ background: themeColors.background.sections?.experience || themeColors.background.gradient }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: isDarkMode ? themeColors.colors.white : themeColors.colors.pink[500] }}>
          Teaching and voice
        </h2>
        <p className="max-w-3xl mx-auto text-center text-lg mb-10" style={{ color: bodyColor }}>
          The work only lands if the people around it can use it, so I teach, demo and explain it in whatever format the room needs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {items.map(({ icon: Icon, title, body }) => (
            <Card key={title} style={{ backgroundColor: themeColors.card.background, border: `1px solid ${themeColors.card.border}` }}>
              <CardContent className="pt-6 space-y-2">
                <Icon className="h-6 w-6" style={{ color: accent }} aria-hidden="true" />
                <h3 className="text-lg font-bold" style={{ color: accent }}>{title}</h3>
                <p className="text-sm" style={{ color: bodyColor }}>{body}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <figure
          className="max-w-3xl mx-auto rounded-2xl p-6 md:p-8"
          style={{ backgroundColor: themeColors.card.background, border: `1px solid ${themeColors.card.border}` }}
        >
          <Quote className="h-6 w-6 mb-3" style={{ color: accent }} aria-hidden="true" />
          <blockquote className="text-lg md:text-xl italic leading-relaxed" style={{ color: isDarkMode ? themeColors.colors.white : themeColors.colors.dark[800] }}>
            “Denisse, I just wanted to comment that I enjoyed watching some of the work you were doing on the Retail Lab
            yesterday, and what you’re producing is phenomenal. It looks fantastic and the whole project has just reached
            such a higher state of the art. You are an artist at what you do!”
          </blockquote>
          <figcaption className="mt-4 text-sm font-semibold" style={{ color: accent }}>
            Ash Black, manager, on the Lundgren Retail XR Lab
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default TeachingVoice;
