import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page not found | THANOS Technologies" description="The requested page could not be found." />
      <section className="section not-found">
        <div className="section-label">404 / PAGE NOT FOUND</div>
        <h1>THIS PAGE IS OFF THE FLIGHT PATH.</h1>
        <p>The page you are looking for may have moved. Return to the THANOS homepage or browse the product catalogue.</p>
        <div className="actions">
          <Link className="btn btn-primary" to="/">
            Back to home ↗
          </Link>
          <Link className="btn btn-outline" to="/products">
            View products ↗
          </Link>
        </div>
      </section>
    </>
  );
}
