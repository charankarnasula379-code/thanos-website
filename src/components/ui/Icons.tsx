import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps): IconProps => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
  ...props,
});

export const ArrowRight = (p: IconProps) => (
  <svg {...base(p)}><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);
export const ArrowUpRight = (p: IconProps) => (
  <svg {...base(p)}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const MenuIcon = (p: IconProps) => (
  <svg {...base(p)}><path d="M3 7h18M3 12h18M3 17h18" /></svg>
);
export const CloseIcon = (p: IconProps) => (
  <svg {...base(p)}><path d="M5 5l14 14M19 5 5 19" /></svg>
);
export const PhoneIcon = (p: IconProps) => (
  <svg {...base(p)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const MailIcon = (p: IconProps) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></svg>
);
export const PinIcon = (p: IconProps) => (
  <svg {...base(p)}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const GlobeIcon = (p: IconProps) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></svg>
);
export const WhatsAppIcon = (p: IconProps) => (
  <svg {...base({ strokeWidth: 1.4, ...p })}>
    <path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 19L4 20Z" />
    <path d="M9.2 8.8c.2 2.6 3.2 5.6 5.9 5.9l1-1.3-1.9-1-.9.7c-.8-.4-1.9-1.5-2.3-2.3l.7-.9-1-1.9-1.5 1Z" />
  </svg>
);

/* "Why THANOS" minimal line icons */
export const IconIndia = (p: IconProps) => (
  <svg {...base(p)}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><path d="M9 10h6M10 8.2h4M10 11.8h4" /></svg>
);
export const IconCalendar = (p: IconProps) => (
  <svg {...base(p)}><rect x="3.5" y="5" width="17" height="15" rx="1" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
);
export const IconCertificate = (p: IconProps) => (
  <svg {...base(p)}><circle cx="12" cy="9.5" r="5.5" /><path d="m9 14.5-1.5 6L12 18l4.5 2.5-1.5-6" /><path d="m10 9.5 1.5 1.5 2.8-3" /></svg>
);
export const IconShield = (p: IconProps) => (
  <svg {...base(p)}><path d="M12 3 5 6v5.5c0 4.4 2.9 8 7 9.5 4.1-1.5 7-5.1 7-9.5V6l-7-3Z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg>
);
export const IconChip = (p: IconProps) => (
  <svg {...base(p)}><rect x="6" y="6" width="12" height="12" rx="1" /><rect x="9.5" y="9.5" width="5" height="5" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></svg>
);
export const IconSupport = (p: IconProps) => (
  <svg {...base(p)}><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1" /><rect x="17" y="14" width="4" height="6" rx="1" /><path d="M19 20a4 4 0 0 1-4 2h-2" /></svg>
);
export const IconFactory = (p: IconProps) => (
  <svg {...base(p)}><path d="M3 21V10l6 3V10l6 3V6h3a3 3 0 0 1 3 3v12H3Z" /><path d="M8 21v-3M13 21v-3M18 21v-3" /></svg>
);
export const IconWrench = (p: IconProps) => (
  <svg {...base(p)}><path d="M14.7 6.3a4 4 0 0 0 5 5L21 12.6 12.6 21a2.8 2.8 0 0 1-4-4L17 8.6l-.3-.3a4 4 0 0 0-5-5l2.4 2.4-1.6 1.6-2.4-2.4Z" /></svg>
);