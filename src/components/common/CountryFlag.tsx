import { useId } from "react";

export type CountryCode = "uk" | "usa" | "india";

interface FlagProps {
  className?: string;
}

/**
 * Crisp SVG flag for the United Kingdom.
 */
export function UkFlag({ className = "w-6 h-4" }: FlagProps) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-label="United Kingdom Flag"
      role="img"
    >
      <clipPath id={clipId}>
        <rect width="60" height="40" rx="2" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="60" height="40" fill="#012169" />
        <line x1="0" y1="0" x2="60" y2="40" stroke="#FFFFFF" strokeWidth="8" />
        <line x1="60" y1="0" x2="0" y2="40" stroke="#FFFFFF" strokeWidth="8" />
        <line x1="0" y1="0" x2="30" y2="20" stroke="#C8102E" strokeWidth="2.8" />
        <line x1="60" y1="40" x2="30" y2="20" stroke="#C8102E" strokeWidth="2.8" />
        <line x1="60" y1="0" x2="30" y2="20" stroke="#C8102E" strokeWidth="2.8" />
        <line x1="0" y1="40" x2="30" y2="20" stroke="#C8102E" strokeWidth="2.8" />
        <rect x="24" width="12" height="40" fill="#FFFFFF" />
        <rect y="14" width="60" height="12" fill="#FFFFFF" />
        <rect x="26" width="8" height="40" fill="#C8102E" />
        <rect y="16" width="60" height="8" fill="#C8102E" />
      </g>
    </svg>
  );
}

/**
 * Crisp SVG flag for the United States.
 */
export function UsaFlag({ className = "w-6 h-4" }: FlagProps) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-label="United States Flag"
      role="img"
    >
      <clipPath id={clipId}>
        <rect width="60" height="40" rx="2" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="60" height="40" fill="#B22234" />
        <rect y="3.08" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="9.23" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="15.38" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="21.54" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="27.69" width="60" height="3.08" fill="#FFFFFF" />
        <rect y="33.85" width="60" height="3.08" fill="#FFFFFF" />
        <rect width="25" height="21.54" fill="#3C3B6E" />
        <g fill="#FFFFFF">
          <circle cx="4" cy="3.5" r="1.1" />
          <circle cx="9" cy="3.5" r="1.1" />
          <circle cx="14" cy="3.5" r="1.1" />
          <circle cx="19" cy="3.5" r="1.1" />
          <circle cx="6.5" cy="7" r="1.1" />
          <circle cx="11.5" cy="7" r="1.1" />
          <circle cx="16.5" cy="7" r="1.1" />
          <circle cx="21.5" cy="7" r="1.1" />
          <circle cx="4" cy="10.5" r="1.1" />
          <circle cx="9" cy="10.5" r="1.1" />
          <circle cx="14" cy="10.5" r="1.1" />
          <circle cx="19" cy="10.5" r="1.1" />
          <circle cx="6.5" cy="14" r="1.1" />
          <circle cx="11.5" cy="14" r="1.1" />
          <circle cx="16.5" cy="14" r="1.1" />
          <circle cx="21.5" cy="14" r="1.1" />
          <circle cx="4" cy="17.5" r="1.1" />
          <circle cx="9" cy="17.5" r="1.1" />
          <circle cx="14" cy="17.5" r="1.1" />
          <circle cx="19" cy="17.5" r="1.1" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Crisp SVG flag for India.
 */
export function IndiaFlag({ className = "w-6 h-4" }: FlagProps) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-label="India Flag"
      role="img"
    >
      <clipPath id={clipId}>
        <rect width="60" height="40" rx="2" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="60" height="13.33" fill="#FF9933" />
        <rect y="13.33" width="60" height="13.34" fill="#FFFFFF" />
        <rect y="26.67" width="60" height="13.33" fill="#138808" />
        <circle cx="30" cy="20" r="4.8" fill="none" stroke="#000080" strokeWidth="0.8" />
        <circle cx="30" cy="20" r="1.1" fill="#000080" />
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <line
            key={deg}
            x1="30"
            y1="15.5"
            x2="30"
            y2="24.5"
            stroke="#000080"
            strokeWidth="0.5"
            transform={`rotate(${deg} 30 20)`}
          />
        ))}
      </g>
    </svg>
  );
}

const FLAG_BY_COUNTRY: Record<CountryCode, React.ComponentType<FlagProps>> = {
  uk: UkFlag,
  usa: UsaFlag,
  india: IndiaFlag,
};

/**
 * Renders the SVG flag corresponding to a Netcradus office country code.
 */
export function CountryFlag({
  country,
  className,
}: {
  country: CountryCode;
  className?: string;
}) {
  const FlagComponent = FLAG_BY_COUNTRY[country];
  return <FlagComponent className={className} />;
}
