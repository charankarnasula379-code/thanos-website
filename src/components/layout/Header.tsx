"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT, NAV_LINKS } from "@/data/company";
import { cx } from "@/lib/cx";
import { ArrowRight, CloseIcon, MailIcon, MenuIcon, PhoneIcon } from "../ui/Icons";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

type ActiveId = (typeof NAV_LINKS)[number]["id"];

function activeFromPath(pathname: string): ActiveId | null {
  if (pathname.startsWith("/products")) return "products";
  if (pathname.startsWith("/parts") || pathname.startsWith("/custom-platforms")) return "services";
  return null;
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [homeActive, setHomeActive] = useState<ActiveId>("home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const open = openPath === pathname;
  const active: ActiveId | null = isHome ? homeActive : activeFromPath(pathname);

  /* solid background after scrolling */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 40));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* scroll-spy on the homepage */
  useEffect(() => {
    if (!isHome) return;
    const ids = NAV_LINKS.map((l) => l.id);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio);
          else visible.delete(e.target.id);
        }
        const first = ids.find((id) => visible.has(id));
        setHomeActive((first as ActiveId) ?? "home");
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.01] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  /* mobile menu: scroll lock, Escape, focus trap */
  const close = useCallback(() => {
    setOpenPath(null);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []).concat(toggleRef.current ? [toggleRef.current] : []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpenPath(null);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const solid = !isHome || scrolled || open;

  return (
    <>
      <header className={cx(styles.header, solid && styles.solid, scrolled && styles.scrolled, !isHome && styles.inner, open && styles.menuOpen)}>
        <div className={cx("container", styles.bar)}>
          <Logo className={styles.logo} height={26} onClick={() => setOpenPath(null)} />

          <nav className={styles.nav} aria-label="Primary">
            <ul className={styles.list}>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link href={link.href} className={cx(styles.link, active === link.id && styles.active)} aria-current={active === link.id ? "true" : undefined}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Link href="/#contact" className={cx("btn btn--light btn--sm", styles.cta)}>
              Enquire Now
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className={styles.toggle}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpenPath((cur) => (cur === pathname ? null : pathname))}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" ref={panelRef} className={cx(styles.panel, open && styles.panelOpen)} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile primary" className={cx("container", styles.panelInner)}>
          <ul>
            {NAV_LINKS.map((link, i) => (
              <li key={link.id} style={{ "--i": i } as React.CSSProperties}>
                <Link href={link.href} className={cx(styles.panelLink, active === link.id && styles.panelActive)} onClick={() => setOpenPath(null)}>
                  <span className={styles.panelIndex}>{String(i + 1).padStart(2, "0")}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.panelFoot}>
            <Link href="/#contact" className="btn btn--primary btn--block" onClick={() => setOpenPath(null)}>
              Enquire Now <ArrowRight />
            </Link>
            <ul className={styles.panelContact}>
              <li>
                <a href={`tel:${CONTACT.phones[0].tel}`}>
                  <PhoneIcon /> {CONTACT.phones[0].display}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.salesEmail}`}>
                  <MailIcon /> {CONTACT.salesEmail}
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </>
  );
}