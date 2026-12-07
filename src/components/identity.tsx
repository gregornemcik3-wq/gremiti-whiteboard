/**
 * GREMITI identity assets: the "G" monogram and the full GREMITI wordmark.
 * Both render via currentColor so callers pick the color
 * (in-app always the iris token — never a hardcoded hex).
 */

const WORDMARK_FONT =
  "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"

export function Mark({
  className,
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <text
        x="12"
        y="19.5"
        textAnchor="middle"
        fill="currentColor"
        fontFamily={WORDMARK_FONT}
        fontSize="22"
        fontWeight="800"
      >
        G
      </text>
    </svg>
  )
}

export function Lockup({
  className,
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <svg
      viewBox="0 0 150 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <text
        x="75"
        y="19.5"
        textAnchor="middle"
        fill="currentColor"
        fontFamily={WORDMARK_FONT}
        fontSize="22"
        fontWeight="800"
        letterSpacing="3"
      >
        GREMITI
      </text>
    </svg>
  )
}
