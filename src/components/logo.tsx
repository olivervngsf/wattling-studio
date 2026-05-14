type LogoProps = {
  className?: string;
  size?: number;
  label?: string;
};

export function Logo({ className, size = 56, label = "Wattling Studio" }: LogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id="w-grad" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#9aa6ff" />
          <stop offset="45%" stopColor="#5b6bff" />
          <stop offset="100%" stopColor="#ff3ea0" />
        </radialGradient>
        <radialGradient id="w-shine" cx="35%" cy="25%" r="35%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill="#08070a" />
      <circle cx="60" cy="60" r="58" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <text
        x="60"
        y="78"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontWeight={700}
        fontSize="64"
        fill="url(#w-grad)"
        style={{ fontStyle: "italic" }}
      >
        W
      </text>
      <ellipse cx="48" cy="44" rx="16" ry="9" fill="url(#w-shine)" />
    </svg>
  );
}
