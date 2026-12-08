interface BrandLogoProps {
  className?: string;
  title?: string;
}

/**
 * Official ƎE (EvolucentSphere) monogram mark, rendered as inline SVG so it
 * stays crisp at any size and adapts to light/dark themes via currentColor.
 */
export default function BrandLogo({ className = 'h-6 w-6', title = 'EvolucentSphere' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      className={className}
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
      >
        ƎE
      </text>
    </svg>
  );
}
