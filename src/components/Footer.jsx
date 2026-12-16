import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand-block">
        <Link className="brand" to="/" aria-label="THANOS homepage">
          <img className="brand-logo" src="/assets/thanos-logo-white.png" alt="THANOS" width="800" height="310" />
        </Link>
        <p className="footer-tag">Designed &amp; built in India</p>
      </div>
      <div className="footer-nav" aria-label="Footer navigation">
        <Link to="/products">Products</Link>
        <Link to="/technology">Technology</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/privacy-policy">Privacy</Link>
      </div>
      <div className="footer-meta">
        <span>Hyderabad, Telangana, India</span>
        <span>&copy; {new Date().getFullYear()} THANOS Technologies Private Limited</span>
      </div>
    </footer>
  );
}
