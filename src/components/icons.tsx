type IconProps = {
  className?: string;
  size?: number;
};

const base = (size = 22, className = "") => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true,
});

export function IconDesign({ className, size = 22 }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <rect x="3" y="3" width="18" height="14" rx="2" />
      <path d="M3 10h18M8 17v4M16 17v4M6 21h12" />
      <circle cx="8" cy="6.5" r="0.6" fill="currentColor" />
      <circle cx="10.5" cy="6.5" r="0.6" fill="currentColor" />
      <circle cx="13" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconCode({ className, size = 22 }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M14 4l-4 16" />
    </svg>
  );
}

export function IconBrand({ className, size = 22 }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a14 14 0 010 18M3 12h18M12 3a14 14 0 000 18" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconLaunch({ className, size = 22 }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M14 4l6 6-9 9-6-1-1-6 9-9z" />
      <path d="M9 15l-3 3M14 4l6 6" />
      <circle cx="15.5" cy="8.5" r="1.4" />
    </svg>
  );
}

export function IconOptimize({ className, size = 22 }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M3 17l5-5 4 4 8-8" />
      <path d="M14 8h6v6" />
      <circle cx="8" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconSpark({ className, size = 22 }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5l2.8 2.8M15.7 15.7l2.8 2.8M5.5 18.5l2.8-2.8M15.7 8.3l2.8-2.8" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconCheck({ className, size = 18 }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={2.2}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function IconClose({ className, size = 18 }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={2}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function IconChevron({ className, size = 18 }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={2}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function IconCopy({ className, size = 14 }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" />
    </svg>
  );
}

export function IconArrowUpRight({ className, size = 14 }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={2}>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function IconQuote({ className, size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M9 6c-3.3 0-6 2.7-6 6v6h6v-6H6c0-1.7 1.3-3 3-3V6zm12 0c-3.3 0-6 2.7-6 6v6h6v-6h-3c0-1.7 1.3-3 3-3V6z" />
    </svg>
  );
}

export function IconStar({ className, size = 14 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2l2.9 6.5 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.8l1.6-7L2 9.1l7.1-.6L12 2z" />
    </svg>
  );
}
