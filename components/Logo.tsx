import { LOGO_DOT, LOGO_VIEW } from '@/lib/logo';

/**
 * The MavorQ logo. Shapes live once in the sprite in layout.tsx (#mq-body) and are tinted with
 * currentColor, so the same logo works on the dark and the light pages. The red dot is its own element
 * so it can be animated.
 */
export default function Logo({ variant = 'full', className = '' }: { variant?: 'full' | 'mark'; className?: string }) {
  return (
    <svg
      className={`logo logo-${variant} ${className}`}
      viewBox={LOGO_VIEW[variant]}
      role="img"
      aria-label="MavorQ — Appearance Care"
    >
      <g className="logo-body">
        <use href="#mq-body" />
      </g>
      <circle className="logo-dot" cx={LOGO_DOT.cx} cy={LOGO_DOT.cy} r={LOGO_DOT.r} />
    </svg>
  );
}
