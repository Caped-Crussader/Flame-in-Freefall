interface IconProps {
  size?: number;
}

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true as const,
  style: { flexShrink: 0, display: 'inline-block', verticalAlign: '-0.18em' },
});

export function IconFlame({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="10" cy="11" r="5" />
      <path d="M10 3v2M10 16v1M4.5 11H2.5M17.5 11h-2" />
    </svg>
  );
}

export function IconSun({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="10" cy="10" r="3.5" />
      <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" />
    </svg>
  );
}

export function IconMoon({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M14.8 12.6A5.8 5.8 0 0 1 7.4 5.2a5.8 5.8 0 1 0 7.4 7.4Z" />
    </svg>
  );
}

export function IconAlert({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M10 3 17.5 16.5H2.5L10 3Z" />
      <path d="M10 8v4M10 14.2v.2" />
    </svg>
  );
}

export function IconDocument({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M4.5 2.5h7.5l3.5 3.5v11.5h-11V2.5Z" />
      <path d="M12 2.5V6h3.5M7 9.5h6M7 12.5h6" />
    </svg>
  );
}

export function IconPrinter({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M5.5 7V3h9v4M5.5 14H3V8h14v6h-2.5" />
      <rect x="5.5" y="11.5" width="9" height="5.5" />
    </svg>
  );
}

export function IconDownload({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M10 3v9.5M6.5 9l3.5 3.5L13.5 9M3.5 16h13" />
    </svg>
  );
}

export function IconEye({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z" />
      <circle cx="10" cy="10" r="2.2" />
    </svg>
  );
}

export function IconScale({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M10 3v14M5 17h10M4 6.5h12M4 6.5 2.5 12h3L4 6.5ZM16 6.5 14.5 12h3L16 6.5Z" />
    </svg>
  );
}

export function IconShield({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M10 2.5 16 5v4.8c0 3.7-2.6 6.5-6 7.7-3.4-1.2-6-4-6-7.7V5l6-2.5Z" />
      <path d="M7.5 10.2 9.3 12l3.4-3.6" />
    </svg>
  );
}

export function IconChart({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M3 16.5h14M3 3.5v13M6.5 12.5l3-3.5 2.5 2 4.5-5" />
    </svg>
  );
}

export function IconSearch({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="8.8" cy="8.8" r="5" />
      <path d="m12.6 12.6 4 4" />
    </svg>
  );
}

export function IconClose({ size = 15 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="m4.5 4.5 11 11M15.5 4.5l-11 11" />
    </svg>
  );
}

export function IconFlag({ size = 13 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M4.5 3v14M4.5 4h10l-2 3.2 2 3.3h-10" />
    </svg>
  );
}

export function IconBan({ size = 15 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="10" cy="10" r="6.5" />
      <path d="m5.4 14.6 9.2-9.2" />
    </svg>
  );
}

export function IconHelp({ size = 15 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="10" cy="10" r="6.5" />
      <path d="M7.8 8a2.3 2.3 0 0 1 4.4.7c0 1.4-2.2 1.8-2.2 3M10 14.3v.2" />
    </svg>
  );
}

export function IconDiamond({ size = 14 }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M10 3 16.5 10 10 17 3.5 10 10 3Z" />
    </svg>
  );
}

export function IconCircleDash({ size = 15 }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="10" cy="10" r="6.5" strokeDasharray="3 2.5" />
    </svg>
  );
}
