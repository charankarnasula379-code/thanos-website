import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Technology', to: '/technology' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

function isActive(pathname, to) {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 18);
      setProgress(h > 0 ? Math.min(y / h, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <Link className="brand" to="/" aria-label="THANOS homepage">
        <img className="brand-logo" src="/assets/thanos-logo-white.png" alt="THANOS Technologies" width="800" height="310" />
      </Link>

      <nav className={`nav${open ? ' open' : ''}`} id="primary-navigation" aria-label="Primary">
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={isActive(pathname, item.to) ? 'active' : undefined}
            aria-current={isActive(pathname, item.to) ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Link className="header-cta" to="/contact">
        Enquire
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
      </button>
    </header>
  );
}
