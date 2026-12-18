import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import AsciiMorphText from '../AsciiMorphText';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors } from '../../hooks/useThemeColors';
import { socialLinks } from '../../config/socialLinks';


const About = () => {
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();

  // Positioning: one headline instead of a carousel of job titles.
  const headlineLead = 'I build sensitive technology people can trust,';
  const headlineTail = "shaped by every industry I've worked in.";
  const subline =
    "Product-oriented engineer across AI, security and spatial computing. I've protected health data, turned Biosphere 2 into a digital twin, taught teams from diverse backgrounds who'd inherit my work, and pitched it to a former Fortune 500 CEO.";

  const fullAsciiArt = `⠀⠀⠀⠀⠀⠀⠀⢀⣠⣶⣿⣿⣿⣿⣿⣿⣿⣶⣤⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣠⣾⣿⣿⣿⣿⣿⣿⡿⠛⠉⠉⠛⢿⣿⣷⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢀⣾⣿⣿⣿⣿⣿⣿⣿⣿⠀⠀⠀⠀⠀⠀⠀⠻⣿⣧⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⢀⣿⣿⡿⠟⠛⠛⠻⣿⣿⣿⠀⠀⠀⠀⠀⠀⠀⠀⠘⢿⣧⠀⠀⠀⠀⠀⠀⠀
⠀⠀⣼⣿⡟⠀⠀⠀⠀⠀⠈⢻⣿⣇⠀⠀⣴⣷⡄⠀⠀⠀⠘⣿⡆⠀⠀⣀⣤⣤⣄
⠀⠀⣿⣿⠁⠀⠀⠀⠀⠀⠀⠈⣿⠿⢷⡀⠘⠛⠃⠀⠀⠀⠀⣿⣅⣴⡿⠟⠋⢹⣿
⠀⠀⢻⣿⡀⠀⠀⠀⢾⣿⡆⠀⢿⣤⣴⡇⠀⠀⠀⠸⠘⠀⢠⡟⠋⠁⠀⠀⠀⢸⡟
⠀⠀⠈⢿⣇⠀⠀⠀⠈⠉⠁⠀⠀⠉⠉⠀⠀⠀⠀⠀⠀⢀⡾⠁⠀⠀⠀⠀⠀⣼⡟
⠀⠀⠀⠈⢿⣦⡀⠀⠃⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⠸⠁⠀⠀⠀⠀⠀⢰⣿⠃
⠀⠀⠀⠀⠀⣹⣿⣶⣤⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠄⠁⠀⠐⢧⠀⠀⢀⣾⡟⠀⠀
⠀⠀⠀⢠⣾⠟⠉⠀⠀⠉⠉⠀⠐⠂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⢿⣶⡿⠋⠀⠀⠀
⣠⣶⡾⠋⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⡇⠀⠀⠀⠀
⢻⣧⣄⠀⠀⠀⢰⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⠀⠀⠀⠀
⠀⠉⠛⠿⣷⣶⣾⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣤⣤⣾⣿⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⢹⣿⣿⣿⣿⣷⣦⡀⠀⢀⣀⠀⠀⠀⣠⣴⣿⣿⣿⣿⣷⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠻⢿⣿⣿⣿⣿⠿⠿⠛⠉⠻⠿⠿⠿⣿⣿⣿⠿⠟⠁⠀⠀⠀⠀`;

  return (
    <section id="about" className="min-h-screen" style={{
      background: themeColors.background.sections?.about || themeColors.background.gradient,
      transition: 'background 0.3s ease-in-out',
      width: '100%',
      maxWidth: '100vw',
      contain: 'layout style'
    }}>
      {/* Hero Section */}
      <div className="py-10 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start max-w-6xl mx-auto gap-8">
            <div className="text-left w-full md:w-auto">
              <div className="ascii-container justify-start text-3xl md:text-4xl lg:text-5xl">
                <AsciiMorphText text="Hi, I'm Denisse" />
              </div>
              <h1
                className="hero-headline mt-4 max-w-2xl text-2xl md:text-3xl lg:text-4xl font-bold leading-tight"
                style={{ color: isDarkMode ? themeColors.colors.white : themeColors.colors.dark[800] }}
              >
                {headlineLead}{' '}
                <span style={{ color: isDarkMode ? themeColors.colors.pink[300] : themeColors.colors.pink[500] }}>
                  {headlineTail}
                </span>
              </h1>
              <p
                className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed"
                style={{ color: isDarkMode ? themeColors.colors.dark[200] : themeColors.colors.dark[600] }}
              >
                {subline}
              </p>
              <p
                className="mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(253, 213, 223, 0.12)' : themeColors.colors.pink[50],
                  color: isDarkMode ? themeColors.colors.pink[300] : themeColors.colors.pink[500],
                  border: `1px solid ${isDarkMode ? themeColors.colors.pink[300] : themeColors.colors.pink[200]}`
                }}
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Bilingual (English/Spanish) · Open to full-time roles and relocation anywhere in the US
              </p>
              <div className="hero-buttons flex justify-start gap-3 mt-4">
                <button
                  className="hero-action-btn text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5"
                  onClick={() => {
                    window.open(`${import.meta.env.BASE_URL}resume.pdf`, '_blank');
                  }}
                >
                  Resume →
                </button>
                <Link
                  to="/contact"
                  className="hero-action-btn text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5"
                >
                  Contact →
                </Link>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-action-btn text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5"
                >
                  LinkedIn →
                </a>
              </div>
            </div>
            <div className="hidden md:block" style={{ 
              fontSize: '0.8rem', 
              lineHeight: '1', 
              fontFamily: 'monospace', 
              minHeight: '150px', 
              color: isDarkMode ? themeColors.primary : themeColors.colors.pink[500],
              animation: 'fadeIn 1s ease-in',
              opacity: 1
            }}>
              <pre style={{ margin: 0 }}>{fullAsciiArt}</pre>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default About;