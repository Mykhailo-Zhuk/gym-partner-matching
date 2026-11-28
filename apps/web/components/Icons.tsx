import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

const baseProps = (size: number, className?: string): React.SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className,
});

export function IconSearch({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 3 3" />
    </svg>
  );
}

export function IconSend({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)} strokeWidth={1.7}>
      <path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" />
    </svg>
  );
}

export function IconCheck({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m3.5 8.2 2.8 2.8 6.2-6" />
    </svg>
  );
}

export function IconArrowRight({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2.5 8h11M9.5 4l4 4-4 4" />
    </svg>
  );
}

export function IconChevronDown({ size = 12, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)} viewBox="0 0 12 12" strokeWidth={1.5}>
      <path d="M3 4.5l3 3 3-3" />
    </svg>
  );
}

export function IconMenu({ size = 18, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)} viewBox="0 0 18 18">
      <path d="M2 5h14M2 13h14" />
    </svg>
  );
}

export function IconUsers({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="6" cy="5.5" r="2.2" />
      <path d="M2 13.5c0-2.1 1.8-3.5 4-3.5s4 1.4 4 3.5" />
      <circle cx="11.5" cy="6" r="1.7" />
      <path d="M11.5 10c1.5 0 2.7 1 2.7 2.8" />
    </svg>
  );
}

export function IconUser({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="8" cy="5.5" r="2.5" />
      <path d="M3 13.5c0-2.3 2.2-4 5-4s5 1.7 5 4" />
    </svg>
  );
}

export function IconUserPlus({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="6.5" cy="5.5" r="2.3" />
      <path d="M2 13.5c0-2.2 2-3.7 4.5-3.7s4.5 1.5 4.5 3.7" />
      <path d="M13 4.5v4M11 6.5h4" />
    </svg>
  );
}

export function IconLogIn({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M9.5 2.5h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-3" />
      <path d="M6.5 11 9.5 8l-3-3M2 8h7.5" />
    </svg>
  );
}

export function IconInbox({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2.5 9.5h3.2l1 1.7h2.6l1-1.7h3.2" />
      <path d="M3.5 3h9l1.5 6.5V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V9.5L3.5 3Z" />
    </svg>
  );
}

export function IconMessage({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M13.5 10a1.5 1.5 0 0 1-1.5 1.5H5.5L2.5 14V4A1.5 1.5 0 0 1 4 2.5h8A1.5 1.5 0 0 1 13.5 4v6Z" />
    </svg>
  );
}

export function IconCalendar({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="2.2" y="3.2" width="11.6" height="10.6" rx="1.5" />
      <path d="M5.2 1.8v2.4M10.8 1.8v2.4M2.2 6.5h11.6" />
    </svg>
  );
}

export function IconMapPin({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8 14s4.5-4.1 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 9.9 8 14 8 14Z" />
      <circle cx="8" cy="6.5" r="1.5" />
    </svg>
  );
}

export function IconStar({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m8 2 1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4L2.2 6.3l4-.6L8 2Z" />
    </svg>
  );
}

export function IconBarChart({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3.5 13V9.5M8 13V5.5M12.5 13V3" />
    </svg>
  );
}

export function IconDumbbell({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4.5 8h7M3 5.5v5M13 5.5v5M1.5 6.5v3M14.5 6.5v3" />
    </svg>
  );
}

export function IconFlame({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8.5 2C8.5 4.5 11.5 6 11.5 9.5a3.5 3.5 0 1 1-7 0c0-2 1.2-3.5 2.2-4.6 0 1.4.8 2.1 1.5 2.1.7 0 .3-2.5.3-5Z" />
    </svg>
  );
}

export function IconAward({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="8" cy="6.2" r="3.5" />
      <path d="m6 9.3-.8 4.7 2.8-1.5 2.8 1.5-.8-4.7" />
    </svg>
  );
}

export function IconTarget({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="8" cy="8" r="5.5" />
      <circle cx="8" cy="8" r="2.5" />
      <path d="M8 8h.01" />
    </svg>
  );
}

export function IconLink({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6.8 9.2a3 3 0 0 0 4.2 0l2-2a3 3 0 0 0-4.2-4.2l-1 1" />
      <path d="M9.2 6.8a3 3 0 0 0-4.2 0l-2 2a3 3 0 0 0 4.2 4.2l1-1" />
    </svg>
  );
}

export function IconShield({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8 2 3 4.2v3.6c0 3.2 2.1 5.6 5 6.2 2.9-.6 5-3 5-6.2V4.2L8 2Z" />
    </svg>
  );
}

export function IconGlobe({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="8" cy="8" r="5.8" />
      <path d="M2.5 8h11M8 2.2c1.6 1.8 2.4 3.7 2.4 5.8S9.6 12 8 13.8C6.4 12 5.6 10.1 5.6 8S6.4 4 8 2.2Z" />
    </svg>
  );
}
