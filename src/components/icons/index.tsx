"use client";

import React from "react";

interface IconProps {
  className?: string;
  size?: number;
  color?: string;
}

/* ── TEMEL YILDIRIM BOLT ── */
export function BoltIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13L13 2Z"
        fill={color}
        stroke={color}
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path
        d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13L13 2Z"
        fill="url(#bolt-grad)"
        opacity="0.4"
      />
      <defs>
        <linearGradient id="bolt-grad" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00D4FF" />
          <stop offset="1" stopColor="#FFD700" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── SHIELD + BOLT ── */
export function ShieldBoltIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 2L3 6V12C3 16.97 7.02 21.54 12 23C16.98 21.54 21 16.97 21 12V6L12 2Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M12 7L9 12.5H12L11.5 17L15 11.5H12L12 7Z"
        fill={color}
        strokeWidth="0.3"
        stroke={color}
      />
    </svg>
  );
}

/* ── RADAR ── */
export function RadarIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" strokeDasharray="2 3" />
      <circle cx="12" cy="12" r="5.5" stroke={color} strokeWidth="1.5" strokeDasharray="2 3" />
      <circle cx="12" cy="12" r="2" fill={color} />
      <line x1="12" y1="12" x2="19" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="19" cy="6" r="1.5" fill={color} opacity="0.7" />
    </svg>
  );
}

/* ── DRONE ── */
export function DroneIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      {/* Body */}
      <rect x="9" y="10" width="6" height="4" rx="1" fill={color} />
      {/* Arms */}
      <line x1="9" y1="10" x2="5" y2="7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="15" y1="10" x2="19" y2="7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="9" y1="14" x2="5" y2="17" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="15" y1="14" x2="19" y2="17" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Rotors */}
      <ellipse cx="5" cy="7" rx="3" ry="1" stroke={color} strokeWidth="1.2" />
      <ellipse cx="19" cy="7" rx="3" ry="1" stroke={color} strokeWidth="1.2" />
      <ellipse cx="5" cy="17" rx="3" ry="1" stroke={color} strokeWidth="1.2" />
      <ellipse cx="19" cy="17" rx="3" ry="1" stroke={color} strokeWidth="1.2" />
      {/* Camera */}
      <circle cx="12" cy="15.5" r="1" fill={color} opacity="0.6" />
    </svg>
  );
}

/* ── TARGET / SCOPE ── */
export function TargetIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.5" fill={color} />
      <line x1="12" y1="3" x2="12" y2="7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="12" y1="17" x2="12" y2="21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="3" y1="12" x2="7" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="17" y1="12" x2="21" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ── SIGNAL / WAVE ── */
export function SignalIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 12C5 12 7.5 8 12 8C16.5 8 19 12 19 12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 12C8 12 9.5 10 12 10C14.5 10 16 12 16 12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="15" r="2" fill={color} />
      <line x1="12" y1="17" x2="12" y2="21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ── LOCK + BOLT ── */
export function LockBoltIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="4" y="11" width="16" height="10" rx="2" stroke={color} strokeWidth="1.5" />
      <path d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 14L10.5 17H12L11.8 20L13.5 17H12L12 14Z" fill={color} />
    </svg>
  );
}

/* ── AI / BRAIN CHIP ── */
export function AIChipIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="7" y="7" width="10" height="10" rx="1.5" stroke={color} strokeWidth="1.5" />
      <line x1="10" y1="7" x2="10" y2="4" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="14" y1="7" x2="14" y2="4" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="10" y1="20" x2="10" y2="17" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="14" y1="20" x2="14" y2="17" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="7" y1="10" x2="4" y2="10" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="7" y1="14" x2="4" y2="14" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="10" x2="17" y2="10" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="14" x2="17" y2="14" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2" fill={color} opacity="0.8" />
    </svg>
  );
}

/* ── MENU ── */
export function MenuIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <line x1="3" y1="6" x2="21" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="7" y1="12" x2="21" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="3" y1="18" x2="21" y2="18" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ── CLOSE ── */
export function CloseIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <line x1="4" y1="4" x2="20" y2="20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="20" y1="4" x2="4" y2="20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ── ARROW RIGHT ── */
export function ArrowRightIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M5 12H19M13 6L19 12L13 18" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── CHEVRON DOWN ── */
export function ChevronDownIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M6 9L12 15L18 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── MAP PIN ── */
export function MapPinIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 2C8.69 2 6 4.69 6 8C6 12.5 12 22 12 22C12 22 18 12.5 18 8C18 4.69 15.31 2 12 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="12" cy="8" r="2.5" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

/* ── PHONE ── */
export function PhoneIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M6.62 10.79C8.06 13.62 10.38 15.93 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.32 18.76 15.53 20 15.53C20.55 15.53 21 15.98 21 16.53V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.71 6.45 9.09 7.57C9.2 7.92 9.12 8.31 8.84 8.59L6.62 10.79Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ── MAIL ── */
export function MailIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke={color} strokeWidth="1.5" />
      <path d="M3 8L12 13.5L21 8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ── CALENDAR ── */
export function CalendarIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="4" width="18" height="17" rx="2" stroke={color} strokeWidth="1.5" />
      <line x1="3" y1="9" x2="21" y2="9" stroke={color} strokeWidth="1.5" />
      <line x1="8" y1="2" x2="8" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="2" x2="16" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ── STAR ── */
export function StarIcon({ className = "", size = 24, color = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 2L14.9 8.9L22 9.8L17 14.6L18.2 22L12 18.6L5.8 22L7 14.6L2 9.8L9.1 8.9L12 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ── GLOBAL ICON MAP (for dynamic use) ── */
export const iconMap: Record<string, React.ComponentType<IconProps>> = {
  bolt: BoltIcon,
  shield: ShieldBoltIcon,
  radar: RadarIcon,
  drone: DroneIcon,
  target: TargetIcon,
  signal: SignalIcon,
  lock: LockBoltIcon,
  ai: AIChipIcon,
  menu: MenuIcon,
  close: CloseIcon,
  arrow: ArrowRightIcon,
  chevron: ChevronDownIcon,
  map: MapPinIcon,
  phone: PhoneIcon,
  mail: MailIcon,
  calendar: CalendarIcon,
  star: StarIcon,
};
