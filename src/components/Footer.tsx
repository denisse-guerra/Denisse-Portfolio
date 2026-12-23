import { ArrowUp } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const { pathname } = useLocation();
  const onContact = pathname === '/contact';
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <footer className="dm-footer">
      <div className="dm-footer-card">
        {onContact ? (
          <span />
        ) : (
          <div className="dm-footer-lead">
            <p className="dm-display dm-footer-line">Interested in Denisse’s work?</p>
            <Link to="/contact" className="dm-link-act">Contact</Link>
          </div>
        )}
        <div className="dm-footer-end">
          <p className="dm-meta">© {new Date().getFullYear()} Denisse Guerra</p>
          <button type="button" className="dm-to-top" onClick={toTop} aria-label="Back to the top of the page">
            <ArrowUp size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
