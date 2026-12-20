import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ScrambleText } from '@/components/ui/scramble-text';

const sections = [
  { id: 'projects', label: 'Her Work' },
  { id: 'step-inside', label: 'Who is She' },
  { id: 'experience', label: 'Experience' },
];

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
      const current = [...sections].reverse().find(({ id }) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= 120;
      });
      setActive(current ? current.id : null);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const go = (id: string) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      // wait for the home page's lazy sections to mount
      setTimeout(() => scrollToId(id), 400);
    } else {
      scrollToId(id);
    }
  };

  return (
    <nav className={`dm-nav${isScrolled ? ' is-scrolled' : ''}`} aria-label="Main">
      <div className="dm-wrap dm-nav-inner">
        <button
          className="dm-logo"
          onClick={() => {
            setIsOpen(false);
            if (location.pathname !== '/') navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Denisse Guerra, go to the top of the homepage"
        >
          <ScrambleText text="Denisse Guerra" />
        </button>
        <button className="dm-nav-toggle" onClick={() => setIsOpen((o) => !o)} aria-expanded={isOpen} aria-controls="dm-nav-links" aria-label="Menu">
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
        <div id="dm-nav-links" className={`dm-nav-links${isOpen ? ' is-open' : ''}`}>
          {sections.map(({ id, label }) => (
            <button key={id} className={`dm-nav-link${active === id && location.pathname === '/' ? ' is-active' : ''}`} onClick={() => go(id)}>
              {label}
            </button>
          ))}
          <button
            className={`dm-btn dm-btn--act dm-nav-cta${location.pathname === '/contact' ? ' is-active' : ''}`}
            onClick={() => {
              setIsOpen(false);
              navigate('/contact');
            }}
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
