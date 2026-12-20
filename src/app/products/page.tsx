import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { ProductCard } from "@/components/ui/ProductCard";
import { CATEGORIES, PRODUCTS, productsByCategory } from "@/data/products";
import styles from "./products.module.css";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore the complete 2026 THANOS Technologies lineup: SYENA-H10i agriculture drone, FPV Series, Uluka surveillance drones, Gaja heavy-lift multirotors, Hybrid VTOL, AJA, THANOS GCS, USV and training drones.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className="eyebrow eyebrow--rule">2026 Product Catalogue</p>
          <h1 className={styles.title}>Engineered for every mission.</h1>
          <p className={styles.lead}>
            {PRODUCTS.length} unmanned platforms and ground systems designed and built in India across agriculture, defence, surveillance, heavy-lift logistics, training and maritime applications.
          </p>
          <nav className={styles.jump} aria-label="Product categories">
            {CATEGORIES.map((c) => (
              <a key={c.id} href={`#cat-${c.id}`} className={styles.jumpLink}>
                {c.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className={styles.catalog}>
        {CATEGORIES.map((cat) => {
          const items = productsByCategory(cat.id);
          return (
            <section key={cat.id} id={`cat-${cat.id}`} className={`section section--light ${styles.group}`} aria-labelledby={`heading-${cat.id}`}>
              <div className="container">
                <header className={styles.groupHead}>
                  <h2 id={`heading-${cat.id}`} className={styles.groupTitle}>
                    {cat.label}
                  </h2>
                  <span className={styles.groupCount}>
                    {items.length} {items.length === 1 ? "Platform" : "Platforms"}
                  </span>
                </header>
                <div className={styles.grid}>
                  {items.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="section section--dark">
        <div className={`container ${styles.banner}`}>
          <div>
            <p className="eyebrow eyebrow--rule">Bespoke Engineering</p>
            <h2 className={styles.bannerTitle}>Need a custom platform?</h2>
            <p className="lead">
              Application-specific airframe design, custom payload integration, rapid prototyping and ISO 9001:2015 manufacturing.
            </p>
          </div>
          <div className={styles.bannerActions}>
            <Link href="/custom-platforms" className="btn btn--primary">
              Custom Drone Solutions <ArrowRight />
            </Link>
            <Link href="/#contact" className="btn btn--light">
              Enquire Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}