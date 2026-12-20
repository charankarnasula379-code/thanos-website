"use client";

import { usePathname } from "next/navigation";

/** Re-mounts on every navigation: gives inner pages a soft fade-in. The homepage hero is left untouched for LCP. */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div className={pathname === "/" ? undefined : "page-transition"}>{children}</div>;
}