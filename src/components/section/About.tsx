import { Link } from 'react-router-dom';
import { RotatingHeadline } from '@/components/ui/rotating-headline';

const About = () => {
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
    <section id="about" className="dm-hero" aria-labelledby="hero-heading">
      <pre className="dm-hero-ascii" aria-hidden="true">{fullAsciiArt}</pre>
      <div className="dm-wrap" style={{ position: 'relative' }}>
        <p className="dm-hero-niche">Security, AI and XR for healthcare and government</p>
        <RotatingHeadline
          className="dm-display dm-hero-headline"
          lead="I build tech solutions that"
          endings={['redefine accessibility.', 'still protect privacy.', 'serve real people.']}
        />
        <p className="dm-lede">
          Product-oriented engineer across AI, security and spatial computing. I've protected health data, turned
          Biosphere 2 into a digital twin, taught teams from diverse backgrounds who'd inherit my work, and pitched it
          to a former Fortune 500 CEO.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4" style={{ marginTop: 36 }}>
          <Link to="/contact" className="dm-btn dm-btn--act">Contact</Link>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer" className="dm-link-explore">
            View my resume (PDF)
          </a>
        </div>
        <p className="dm-meta" style={{ marginTop: 28 }}>
          Bilingual in English and Spanish. Open to full-time roles, remote or relocating anywhere in the US.
        </p>
      </div>
    </section>
  );
};

export default About;
