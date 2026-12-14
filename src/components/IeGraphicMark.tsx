interface IeGraphicMarkProps {
  variant?: 'edge-right' | 'edge-left' | 'footer';
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Oversized architectural IE geometric motif inspired by the official Brand Book geometry.
 * Never used as a substitute for the official InfraEvents logo lockup.
 */
export function IeGraphicMark({
  variant = 'edge-right',
  tone = 'dark',
  className = '',
}: IeGraphicMarkProps) {
  const iFill = tone === 'dark' ? '#FFFFFF' : '#17191D';
  const iOpacity = tone === 'dark' ? 0.05 : 0.045;
  const eOpacity = tone === 'dark' ? 0.14 : 0.08;

  const positionClasses =
    variant === 'edge-right'
      ? 'right-0 top-1/2 -translate-y-1/2 translate-x-[28%]'
      : variant === 'edge-left'
        ? 'left-0 top-1/2 -translate-y-1/2 -translate-x-[32%]'
        : 'right-0 bottom-0 translate-x-[18%] translate-y-[15%]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute overflow-hidden ${positionClasses} ${className}`}
    >
      <svg
        viewBox="0 0 420 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[340px] sm:w-[460px] lg:w-[580px] h-auto"
      >
        {/* Angled I bar */}
        <polygon
          points="20,320 112,20 176,20 84,320"
          fill={iFill}
          fillOpacity={iOpacity}
        />
        {/* Three angled E bars in selective brand orange */}
        <polygon
          points="196,20 398,20 377,88 175,88"
          fill="#F36B21"
          fillOpacity={eOpacity}
        />
        <polygon
          points="160,136 334,136 313,204 139,204"
          fill="#F36B21"
          fillOpacity={eOpacity}
        />
        <polygon
          points="124,252 326,252 305,320 103,320"
          fill="#F36B21"
          fillOpacity={eOpacity}
        />
      </svg>
    </div>
  );
}
