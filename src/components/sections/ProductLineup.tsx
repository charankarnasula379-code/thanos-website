"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/data/products";
import { cx } from "@/lib/cx";
import { ArrowRight } from "../ui/Icons";
import { ProductCard } from "../ui/ProductCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./ProductLineup.module.css";

type Filter = "all" | CategoryId;

export function ProductLineup() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section id="products" className="section section--light" aria-labelledby="products-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="products-title"
            eyebrow="03 / Product Lineup"
            title="Engineered for every mission."
            description="Explore the THANOS range of unmanned platforms, designed and developed for diverse applications."
            aside={
              <Link href="/products" className="text-link">
                Full catalogue <ArrowRight />
              </Link>
            }
          />
        </Reveal>

        <div className={styles.bar}>
          <div className={styles.tabs} role="tablist" aria-label="Filter platforms by category">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={cx(styles.tab, filter === "all" && styles.tabActive)}
              onClick={() => setFilter("all")}
            >
              All Platforms <span className={styles.count}>{PRODUCTS.length}</span>
            </button>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat.id}
                  className={cx(styles.tab, filter === cat.id && styles.tabActive)}
                  onClick={() => setFilter(cat.id)}
                >
                  {cat.label} <span className={styles.count}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.grid} role="tabpanel">
          {visible.map((product, idx) => (
            <ProductCard key={product.slug} product={product} priority={idx < 3} />
          ))}
        </div>

        <div className={styles.foot}>
          <p className={styles.footNote}>
            Specifications sourced from the THANOS 2026 Product Catalogue. Need a tailored airframe or payload integration?
          </p>
          <Link href="/custom-platforms" className="btn btn--ghost-dark">
            Custom Drone Solutions <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}