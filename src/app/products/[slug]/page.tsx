import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/ui/Icons";
import { ProductCard } from "@/components/ui/ProductCard";
import { CONTACT, whatsappLink } from "@/data/company";
import { getCategory, getProduct, PRODUCTS, relatedProducts } from "@/data/products";
import { productJsonLd } from "@/lib/structured-data";
import styles from "./product-detail.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Platform Not Found" };
  return {
    title: `${product.name} — ${product.type}`,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | THANOS Technologies`,
      description: product.summary,
      images: [{ url: product.image.src, width: product.image.width, height: product.image.height, alt: product.image.alt }],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = relatedProducts(product.slug, 3);

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/products">Products</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.info}>
              <p className="eyebrow eyebrow--rule">
                {category.label} · {product.type}
              </p>
              <h1 className={styles.name}>{product.name}</h1>
              <p className={styles.summary}>{product.summary}</p>

              {product.badges?.length ? (
                <ul className={styles.badges}>
                  {product.badges.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}

              <dl className={styles.highlights}>
                {product.highlights.map((h) => (
                  <div key={h.label}>
                    <dt>{h.label}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
              </dl>

              <div className={styles.actions}>
                <Link href="/#contact" className="btn btn--primary">
                  Enquire About {product.name} <ArrowRight />
                </Link>
                <a
                  href={whatsappLink(`Hello THANOS, I would like to enquire about ${product.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--light"
                >
                  WhatsApp Sales
                </a>
              </div>
            </div>

            <div className={styles.stage}>
              <Image
                src={product.image.src}
                alt={product.image.alt}
                width={product.image.width}
                height={product.image.height}
                sizes="(max-width: 960px) 92vw, 48vw"
                quality={85}
                priority
                className={styles.image}
              />
              <span className={styles.sourceTag}>2026 Catalogue · Page {product.cataloguePage}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light" aria-labelledby="specs-heading">
        <div className={`container ${styles.specLayout}`}>
          <div>
            <p className="eyebrow eyebrow--rule">Technical Specifications</p>
            <h2 id="specs-heading" className={styles.secTitle}>
              Platform Data
            </h2>
            <dl className={styles.specTable}>
              {product.specs.map((s) => (
                <div key={s.label} className={styles.specRow}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.sideCol}>
            {product.features?.length ? (
              <div className={styles.cardBox}>
                <h3>Key Features</h3>
                <ul>
                  {product.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {product.payloads?.length ? (
              <div className={styles.cardBox}>
                <h3>Compatible Payloads</h3>
                <ul>
                  {product.payloads.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {product.applications?.length ? (
              <div className={styles.cardBox}>
                <h3>Applications</h3>
                <ul>
                  {product.applications.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className={styles.contactBox}>
              <h3>Request Technical Dossier</h3>
              <p>
                Confirm current configuration options, payload compatibility and delivery timelines directly with our engineering team.
              </p>
              <p className={styles.direct}>
                <a href={`mailto:${CONTACT.salesEmail}`}>{CONTACT.salesEmail}</a> ·{" "}
                <a href={`tel:${CONTACT.phones[0].tel}`}>{CONTACT.phones[0].display}</a>
              </p>
              <Link href="/#contact" className="btn btn--dark btn--sm">
                Contact THANOS <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="related-heading">
        <div className="container">
          <div className={styles.relHead}>
            <div>
              <p className="eyebrow eyebrow--rule">Explore the Range</p>
              <h2 id="related-heading" className={styles.secTitle}>
                More from THANOS
              </h2>
            </div>
            <Link href="/products" className="text-link">
              View all platforms <ArrowRight />
            </Link>
          </div>
          <div className={styles.relGrid}>
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }} />
    </>
  );
}