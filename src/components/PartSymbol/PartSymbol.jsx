'use client';
/**
 * Technical engineering SVG line-art symbols specific to Screw Compressor Spare Parts.
 * Strictly maps each part's symbolId to its mechanical silhouette.
 */
export function PartSymbol({ symbolId, className = '' }) {
  const sharedProps = {
    className,
    width: 36,
    height: 36,
    viewBox: '0 0 40 40',
    fill: 'none',
    'aria-hidden': true,
  };

  switch (symbolId) {
    case 'oil-filter':
      return (
        <svg {...sharedProps}>
          {/* Threaded spin-on base plate */}
          <rect x="13" y="5" width="14" height="4" rx="1" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 5V3.5H24V5" stroke="currentColor" strokeWidth="1.5" />
          {/* Canister body */}
          <rect x="10" y="9" width="20" height="25" rx="3" stroke="currentColor" strokeWidth="1.6" />
          {/* Seal ring & vertical flutes */}
          <path d="M10 14H30" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 18V30M20 18V30M25 18V30" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'air-filter':
      return (
        <svg {...sharedProps}>
          {/* Top and bottom end caps */}
          <ellipse cx="20" cy="8" rx="11" ry="3.2" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="20" cy="8" rx="4.5" ry="1.3" stroke="currentColor" strokeWidth="1.4" />
          <path d="M9 8V31C9 32.8 13.9 34.2 20 34.2C26.1 34.2 31 32.8 31 31V8" stroke="currentColor" strokeWidth="1.6" />
          {/* Pleated media ribs */}
          <path
            d="M12.5 13V29M16 13.8V30M20 14V30.5M24 13.8V30M27.5 13V29"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'air-oil-separator':
      return (
        <svg {...sharedProps}>
          {/* Wide mounting flange with bolt holes */}
          <rect x="7" y="7" width="26" height="4" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="10.5" cy="9" r="0.9" fill="currentColor" />
          <circle cx="29.5" cy="9" r="0.9" fill="currentColor" />
          {/* Separator cartridge cylinder */}
          <path d="M11 11V31C11 33 15 34.5 20 34.5C25 34.5 29 33 29 31V11" stroke="currentColor" strokeWidth="1.6" />
          {/* Fine coalescing mesh & scavenge pipe */}
          <path d="M14 15L26 27M26 15L14 27" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M20 11V29" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      );

    case 'vfd-drive':
      return (
        <svg {...sharedProps}>
          {/* Drive housing */}
          <rect x="9" y="5" width="22" height="30" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          {/* Digital frequency display */}
          <rect x="13" y="9" width="14" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15.5 12.5H20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Keypad & rotary pot */}
          <circle cx="20" cy="21" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.5" cy="21" r="1" fill="currentColor" />
          <circle cx="25.5" cy="21" r="1" fill="currentColor" />
          {/* Bottom heatsink fins */}
          <path d="M13 28V32M16.5 28V32M20 28V32M23.5 28V32M27 28V32" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'plc-controller':
      return (
        <svg {...sharedProps}>
          {/* Panel bezel */}
          <rect x="5" y="7" width="30" height="26" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          {/* LCD monitor */}
          <rect x="9" y="11" width="22" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
          {/* Telemetry bar readout */}
          <path d="M12 19V16M16 19V14M20 19V15M24 19V13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          {/* Status indicator & tactile buttons */}
          <circle cx="11" cy="27.5" r="1.4" fill="currentColor" />
          <rect x="16" y="26.2" width="4" height="2.6" rx="0.6" stroke="currentColor" strokeWidth="1.3" />
          <rect x="22" y="26.2" width="4" height="2.6" rx="0.6" stroke="currentColor" strokeWidth="1.3" />
          <rect x="28" y="26.2" width="3" height="2.6" rx="0.6" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );

    case 'screw-element':
      return (
        <svg {...sharedProps}>
          {/* Airend bore casing */}
          <rect x="6" y="11" width="28" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
          {/* Drive shaft */}
          <path d="M3 20H6M34 20H37" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          {/* Helical screw rotor threads */}
          <path
            d="M10 11L15 29M16 11L21 29M22 11L27 29M28 11L31.5 23"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M6 20H34" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
        </svg>
      );

    case 'unloader-valve':
      return (
        <svg {...sharedProps}>
          {/* Top actuator piston cap */}
          <rect x="13" y="5" width="14" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20 11V17" stroke="currentColor" strokeWidth="1.6" />
          {/* Flanged intake valve body */}
          <path d="M10 17H30V31H10V17Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 19V29M33 19V29" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          {/* Internal throttle butterfly disc */}
          <circle cx="20" cy="24" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16.5 21.5L23.5 26.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'mpv-valve':
      return (
        <svg {...sharedProps}>
          {/* Inline valve housing */}
          <path d="M6 16H34V32H6V16Z" stroke="currentColor" strokeWidth="1.6" />
          {/* Spring chamber dome */}
          <path d="M14 16V9C14 7.3 16.7 6 20 6C23.3 6 26 7.3 26 9V16" stroke="currentColor" strokeWidth="1.6" />
          {/* Internal tension spring */}
          <path d="M16.5 10.5L23.5 12.5L16.5 14.5L23.5 16.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Directional minimum pressure check arrow */}
          <path d="M12 24H28M28 24L24.5 20.5M28 24L24.5 27.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'combi-cooler':
      return (
        <svg {...sharedProps}>
          {/* Outer frame & manifolds */}
          <rect x="6" y="7" width="28" height="26" rx="2" stroke="currentColor" strokeWidth="1.6" />
          {/* Inlet / outlet ports */}
          <path d="M11 4V7M29 4V7M11 33V36M29 33V36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          {/* Split air/oil finned cores */}
          <path d="M20 7V33" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M9 12H17M9 16H17M9 20H17M9 24H17M9 28H17"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M23 12H31M23 16H31M23 20H31M23 24H31M23 28H31"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return null;
  }
}
