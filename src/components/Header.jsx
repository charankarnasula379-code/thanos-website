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

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="THANOS homepage">
        <img className="brand-logo" src="/assets/thanos-logo-white.png" alt="THANOS Technologies" width="800" height="310" />
      </Link>

      <nav className={`nav${open ? ' open' : ''}`} id="primary-navigation">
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
        Enquire now ↗
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? '✕' : '☰'}
      </button>
    </header>
  );
}
