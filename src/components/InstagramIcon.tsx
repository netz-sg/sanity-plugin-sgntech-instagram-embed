/**
 * Simple Instagram-style glyph, drawn to match the stroke weight of `@sanity/icons`
 * (which ships no Instagram icon of its own).
 */
export function InstagramIcon(): React.JSX.Element {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 25 25"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      data-sanity-icon="instagram"
    >
      <rect x="4.5" y="4.5" width="16" height="16" rx="5" />
      <circle cx="12.5" cy="12.5" r="4" />
      <circle cx="17" cy="8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
