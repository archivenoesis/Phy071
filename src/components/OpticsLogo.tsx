import { useId } from 'react';

interface OpticsLogoProps {
  className?: string;
}

export function OpticsLogo({ className = 'w-8 h-8' }: OpticsLogoProps) {
  const uid = useId();
  const bgGradId = `optics-bg-${uid}`;
  const lensGradId = `optics-lens-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgGradId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
        <linearGradient id={lensGradId} x1="20" y1="10" x2="34" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      {/* Distinct Optical Cobalt-Indigo Background (High Contrast in Both Light & Dark Mode) */}
      <rect width="64" height="64" rx="14" fill={`url(#${bgGradId})`} />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="13"
        stroke="#BAE6FD"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Principal Optical Axis */}
      <line
        x1="7"
        y1="32"
        x2="57"
        y2="32"
        stroke="#BAE6FD"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />

      {/* Bi-convex Converging Thin Lens */}
      <path
        d="M27 10 C34.5 22 34.5 42 27 54 C19.5 42 19.5 22 27 10 Z"
        fill={`url(#${lensGradId})`}
        stroke="#E0F2FE"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="27" y1="12" x2="27" y2="52" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.1" />

      {/* Parallel Incident Rays Bending Through Focal Point F (x=51, y=32) */}
      <polyline
        points="8,18 27,18 51,32 57,35.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="8,46 27,46 51,32 57,28.5"
        stroke="#FDE047"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Central Ray Along Optical Axis */}
      <line x1="8" y1="32" x2="56" y2="32" stroke="#E0F2FE" strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" />

      {/* Arrowheads on Incident Rays */}
      <polyline points="15,15.5 18.5,18 15,20.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="15,43.5 18.5,46 15,48.5" stroke="#FDE047" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />

      {/* Focal Point Marker F */}
      <circle cx="51" cy="32" r="3.6" fill="#FBBF24" stroke="#1E1B4B" strokeWidth="1.3" />
    </svg>
  );
}
