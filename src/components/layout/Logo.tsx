import Image from "next/image";
import Link from "next/link";
import { cx } from "@/lib/cx";

interface LogoProps {
  className?: string;
  height?: number;
  onClick?: () => void;
  href?: string;
}

/** Official THANOS wordmark (white). Intrinsic size 697 x 119. */
export function Logo({ className, height = 28, onClick, href = "/#home" }: LogoProps) {
  const width = Math.round((697 / 119) * height);
  return (
    <Link href={href} className={cx(className)} aria-label="THANOS Technologies - home" onClick={onClick}>
      <Image src="/images/brand/thanos-logo-white.png" alt="THANOS" width={width} height={height} style={{ height, width: "auto" }} priority />
    </Link>
  );
}