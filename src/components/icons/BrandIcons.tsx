import type { SVGProps } from "react";

type BrandIconProps = SVGProps<SVGSVGElement>;

export function IconInterface({ className = "h-6 w-6", ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <rect
        x="3.5"
        y="5"
        width="25"
        height="22"
        rx="3.5"
        fill="#141418"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M3.5 11H28.5" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.45" />
      <rect x="7" y="14.5" width="8" height="9" rx="1.5" fill="#FFE135" />
      <rect x="17.5" y="14.5" width="7.5" height="3.5" rx="1" fill="#FFE135" fillOpacity="0.45" />
      <rect x="17.5" y="20" width="7.5" height="3.5" rx="1" fill="currentColor" fillOpacity="0.3" />
      <circle cx="7.5" cy="8" r="1" fill="#FFE135" />
      <circle cx="11" cy="8" r="1" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export function IconApiCore({ className = "h-6 w-6", ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M16 9.5L8.5 22M16 9.5L23.5 22M8.5 22H23.5"
        stroke="#FFE135"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect
        x="12"
        y="4"
        width="8"
        height="8"
        rx="2"
        fill="#141418"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="4.5"
        y="19"
        width="8"
        height="8"
        rx="2"
        fill="#141418"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect x="19.5" y="19" width="8" height="8" rx="2" fill="#FFE135" />
    </svg>
  );
}

export function IconDataCloud({ className = "h-6 w-6", ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <ellipse
        cx="16"
        cy="8.5"
        rx="10"
        ry="4"
        fill="#FFE135"
        fillOpacity="0.22"
        stroke="#FFE135"
        strokeWidth="1.75"
      />
      <path
        d="M6 8.5V16C6 18.2 10.5 20 16 20C21.5 20 26 18.2 26 16V8.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M6 16V23.5C6 25.7 10.5 27.5 16 27.5C21.5 27.5 26 25.7 26 23.5V16"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="21.5" cy="15.5" r="1.4" fill="#FFE135" />
      <circle cx="21.5" cy="23" r="1.4" fill="#FFE135" />
    </svg>
  );
}

export function IconShieldBlueprint({ className = "h-5 w-5", ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M12 2.5L20 6V12.2C20 17 16.5 20.6 12 22C7.5 20.6 4 17 4 12.2V6L12 2.5Z"
        fill="#FFE135"
        fillOpacity="0.18"
        stroke="#FFE135"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.2L11.2 14.4L15.5 9.8"
        stroke="#F5F3E9"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconCompassVision({ className = "h-6 w-6", ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <circle
        cx="16"
        cy="16"
        r="11.5"
        fill="#141418"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M16 4.5V7.5M16 24.5V27.5M4.5 16H7.5M24.5 16H27.5" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.45" />
      <polygon points="21.5,10.5 18,18 10.5,21.5 14,14" fill="#FFE135" />
      <circle cx="16" cy="16" r="1.75" fill="#0B0B0D" />
    </svg>
  );
}

export function IconCodeFullstack({ className = "h-6 w-6", ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <rect
        x="4"
        y="5.5"
        width="24"
        height="21"
        rx="3.5"
        fill="#141418"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12.5 12L8.5 16L12.5 20"
        stroke="#FFE135"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 12L23.5 16L19.5 20"
        stroke="#FFE135"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 10.8L14.8 21.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

export function IconModularBase({ className = "h-6 w-6", ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M16 4L27 10.2V21.8L16 28L5 21.8V10.2L16 4Z"
        fill="#141418"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M16 10.5L22 14V20.5L16 24L10 20.5V14L16 10.5Z" fill="#FFE135" />
      <path
        d="M16 4V10.5M27 10.2L22 14M5 10.2L10 14M16 24V28"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

export function IconMobileDevice({ className = "h-6 w-6", ...props }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <rect
        x="8.5"
        y="3.5"
        width="15"
        height="25"
        rx="3.2"
        fill="#141418"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect x="11.5" y="8" width="9" height="6" rx="1.2" fill="#FFE135" />
      <rect x="11.5" y="16" width="9" height="2.2" rx="1" fill="currentColor" fillOpacity="0.35" />
      <rect x="11.5" y="21.5" width="9" height="3.2" rx="1.2" fill="#FFE135" fillOpacity="0.55" />
    </svg>
  );
}
