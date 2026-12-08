interface BrandLogoProps {
  className?: string;
  title?: string;
  animated?: boolean;
}

/**
 * Official ƎE (EvolucentSphere) monogram mark. Inline SVG so it stays crisp at
 * any size and adapts to light/dark themes via currentColor. With `animated`,
 * the mark draws itself in on mount and glows on hover.
 */
export default function BrandLogo({ className = 'h-9 w-9', title = 'EvolucentSphere', animated = false }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      className={`${className} ${animated ? 'brand-logo-animated' : ''}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <rect width="64" height="64" rx="14" fill="currentColor" />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fontSize="30"
        fontWeight="800"
        fontFamily="Inter, system-ui, sans-serif"
        letterSpacing="-2"
        fill="#ffffff"
        className={animated ? 'brand-logo-mark' : undefined}
      >
        ƎE
      </text>
    </svg>
  );
}
