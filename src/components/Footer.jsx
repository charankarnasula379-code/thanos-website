import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <Link className="brand" to="/" aria-label="THANOS homepage">
        <img className="brand-logo" src="/assets/thanos-logo-white.png" alt="THANOS" width="800" height="310" />
      </Link>
      <span>DESIGNED &amp; BUILT IN INDIA</span>
      <span>© {new Date().getFullYear()} THANOS TECHNOLOGIES PRIVATE LIMITED</span>
      <Link to="/products">ALL PRODUCTS ↗</Link>
      <Link to="/contact">CONTACT ↗</Link>
      <Link className="footer-privacy" to="/privacy-policy">
        PRIVACY
      </Link>
    </footer>
  );
}
