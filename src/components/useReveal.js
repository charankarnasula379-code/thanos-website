import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SELECTORS = [
  '.section-intro > *',
  '.solution-card',
  '.product-tile',
  '.tech-tile',
  '.about-visual',
  '.about-copy > *',
  '.service-card',
  '.feature-block',
  '.catalogue-card',
  '.product-group-title',
  '.contact-layout > *',
  '.sf-hero-copy > *',
  '.sf-hero-image',
  '.sf-step',
  '.sf-req-grid > article',
  '.sf-gallery figure',
  '.technology-row',
  '.product-detail-copy > *',
  '.product-detail-media',
  '.spec-table > div',
  '.related-card',
  '.compare-table',
  '.about-hero-top > *',
  '.about-hero-main > *',
  '.about-hero-inner > *',
  '.about-founders-grid > article',
  '.about-awards-head > *',
  '.award-list li',
  '.about-orgs-head > *',
  '.about-orgs-col',
  '.about-closing-inner > *',
  '.contact-section > *',
  '.variant-fields > *',
  '.not-found > *',
];

export default function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll(SELECTORS.join(',')));
    const seen = new Set();
    const targets = nodes.filter((node) => {
      if (seen.has(node)) return false;
      seen.add(node);
      return true;
    });

    targets.forEach((node) => {
      if (reduce) {
        node.classList.add('is-visible');
        return;
      }
      if (!node.classList.contains('reveal')) node.classList.add('reveal');
    });

    if (reduce) return undefined;

    const groups = new Map();
    targets.forEach((node) => {
      const parent = node.parentElement;
      if (!parent) return;
      const list = groups.get(parent) || [];
      list.push(node);
      groups.set(parent, list);
    });
    groups.forEach((list) => {
      list.forEach((node, index) => {
        if (!node.style.getPropertyValue('--reveal-delay')) {
          node.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 70}ms`);
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );

    targets.forEach((node) => {
      if (!node.classList.contains('is-visible')) observer.observe(node);
    });

    // Reveal anything already in view on load.
    requestAnimationFrame(() => {
      targets.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
          node.classList.add('is-visible');
          observer.unobserve(node);
        }
      });
    });

    return () => observer.disconnect();
  }, [pathname]);
}
