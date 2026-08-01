/**
 * Kinds of Instagram permalinks that can be embedded.
 *
 * @public
 */
export type InstagramPostKind = 'p' | 'reel' | 'tv'

/**
 * A normalized Instagram post reference.
 *
 * @public
 */
export interface ParsedInstagramPost {
  /** Shortcode of the post, e.g. `DbdPtqcDQs3` */
  id: string
  /** Permalink kind: post, reel or IGTV */
  kind: InstagramPostKind
  /** Canonical permalink without tracking parameters, e.g. `https://www.instagram.com/p/DbdPtqcDQs3/` */
  permalink: string
}

const PERMALINK_ATTRIBUTE = /data-instgrm-permalink=["']([^"']+)["']/i

// Matches /p/<id>/, /reel/<id>/, /reels/<id>/ and /tv/<id>/, optionally prefixed
// by a profile segment such as /nocturnalmelancholic/p/<id>/.
const PERMALINK_PATH = /instagram\.com\/(?:[^/\s"'?]+\/)?(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/i

function normalizeKind(raw: string): InstagramPostKind {
  switch (raw.toLowerCase()) {
    case 'reel':
    case 'reels':
      return 'reel'
    case 'tv':
      return 'tv'
    default:
      return 'p'
  }
}

/**
 * Extracts a canonical Instagram permalink from anything a user is likely to paste:
 * a post URL, a share URL with tracking parameters, or a full `<blockquote>` embed code.
 *
 * Returns `null` when no Instagram post can be found in the input.
 *
 * @example
 * ```ts
 * parseInstagramInput('https://www.instagram.com/p/DbdPtqcDQs3/?utm_source=ig_embed')
 * // => {id: 'DbdPtqcDQs3', kind: 'p', permalink: 'https://www.instagram.com/p/DbdPtqcDQs3/'}
 * ```
 *
 * @public
 */
export function parseInstagramInput(input: string): ParsedInstagramPost | null {
  const value = (input || '').trim()
  if (!value) return null

  // Embed codes carry the canonical permalink in an attribute — prefer it over
  // the many other instagram.com links inside the same markup.
  const fromAttribute = value.match(PERMALINK_ATTRIBUTE)
  const haystack = fromAttribute ? fromAttribute[1] : value

  const match = haystack.match(PERMALINK_PATH) || value.match(PERMALINK_PATH)
  if (!match) return null

  const kind = normalizeKind(match[1])
  const id = match[2]

  return {id, kind, permalink: `https://www.instagram.com/${kind}/${id}/`}
}

/**
 * True when the input contains an embeddable Instagram post.
 *
 * @public
 */
export function isInstagramInput(input: string): boolean {
  return parseInstagramInput(input) !== null
}
