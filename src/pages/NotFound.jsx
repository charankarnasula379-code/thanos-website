import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page not found | THANOS Technologies" description="The requested page could not be found." />
      <section className="section not-found">
        <p className="mono-label">404 / Not found</p>
        <h1>This page is off the flight path.</h1>
        <p>The page you are looking for may have moved. Return to the homepage or browse the product catalogue.</p>
        <div className="actions">
          <Link className="btn btn-primary" to="/">Back to home</Link>
          <Link className="btn btn-outline" to="/products">View products</Link>
        </div>
      </section>
    </>
  );
}
