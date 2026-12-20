import Image from "next/image";
import Link from "next/link";
import { getCategory, type Product } from "@/data/products";
import { ArrowRight } from "./Icons";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  /** hint to next/image for responsive sizing */
  sizes?: string;
  priority?: boolean;
}

/**
 * Reusable product card. Whole card is clickable via the "View Details" link (stretched pseudo-element),
 * which keeps the markup a single accessible link per card.
 */
export function ProductCard({ product, sizes = "(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 31vw", priority }: ProductCardProps) {
  const category = getCategory(product.category);
  const href = `/products/${product.slug}`;

  return (
    <article className={styles.card} data-category={product.category}>
      <div className={styles.stage}>
        <span className={styles.tag}>{category.label}</span>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          width={product.image.width}
          height={product.image.height}
          sizes={sizes}
          quality={85}
          loading={priority ? "eager" : "lazy"}
          className={styles.image}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.type}>{product.type}</p>
        <h3 className={styles.name}>{product.name}</h3>
        <dl className={styles.specs}>
          {product.highlights.map((h) => (
            <div key={h.label} className={styles.spec}>
              <dt>{h.label}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>
        <Link href={href} className={styles.link} aria-label={`View details: ${product.name}`}>
          <span>View Details</span>
          <ArrowRight />
        </Link>
      </div>
    </article>
  );
}