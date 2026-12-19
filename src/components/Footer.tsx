import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const { pathname } = useLocation();
  const onContact = pathname === '/contact';
  return (
    <footer className="dm-band" style={{ padding: '56px 0' }}>
      <div className="dm-wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        {onContact ? (
          <span />
        ) : (
          <div>
            <p className="dm-display" style={{ fontSize: '2.4rem', marginBottom: 12 }}>Hiring for healthcare or government work?</p>
            <Link to="/contact" className="dm-link-act" style={{ fontSize: '1.1rem' }}>Email me</Link>
          </div>
        )}
        <p className="dm-meta">© {new Date().getFullYear()} Denisse Guerra</p>
      </div>
    </footer>
  );
};

export default Footer;
