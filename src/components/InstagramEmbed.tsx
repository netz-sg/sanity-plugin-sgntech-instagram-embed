import {useEffect} from 'react'

import {loadInstagramEmbedScript, processInstagramEmbeds} from '../lib/embedScript'
import {parseInstagramInput} from '../lib/parseInstagram'

/**
 * Props for {@link InstagramEmbed}.
 *
 * @public
 */
export interface InstagramEmbedProps {
  /** Post URL or a pasted Instagram embed code. */
  url: string
  /** Render Instagram's caption below the post. Defaults to `false`. */
  captioned?: boolean
  /** Max width in pixels. Instagram's own embeds cap out at 540. Defaults to `540`. */
  maxWidth?: number
  /** Class name applied to the wrapping element. */
  className?: string
  /** Rendered when the URL does not point to an Instagram post. */
  fallback?: React.ReactNode
}

/**
 * Renders an Instagram post using Instagram's official embed script.
 *
 * The markup matches what Instagram's own embed code produces, so the script
 * replaces it with the real post as soon as it has loaded. Until then — and if
 * the script never loads, for instance because a content blocker dropped it —
 * the blockquote stays a plain link to the post.
 *
 * Server-side rendering is supported: the script is only touched in effects.
 *
 * @public
 */
export function InstagramEmbed(props: InstagramEmbedProps): React.JSX.Element | null {
  const {url, captioned = false, maxWidth = 540, className, fallback = null} = props
  const parsed = parseInstagramInput(url)
  const permalink = parsed?.permalink

  useEffect(() => {
    if (!permalink) return undefined

    let cancelled = false

    loadInstagramEmbedScript()
      .then(() => {
        if (!cancelled) processInstagramEmbeds()
        return undefined
      })
      .catch(() => {
        // Leave the blockquote as-is; it degrades to a link to the post.
        return undefined
      })

    return () => {
      cancelled = true
    }
    // Re-run whenever the embedded post or its caption setting changes, since
    // Instagram replaces the blockquote in place.
  }, [permalink, captioned])

  if (!permalink) return <>{fallback}</>

  return (
    <div className={className} data-instagram-embed={parsed.id}>
      <blockquote
        className="instagram-media"
        data-instgrm-captioned={captioned ? '' : undefined}
        data-instgrm-permalink={permalink}
        data-instgrm-version="14"
        style={{
          background: '#FFF',
          border: 0,
          borderRadius: '3px',
          boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)',
          margin: '1px auto',
          maxWidth: `${maxWidth}px`,
          minWidth: '326px',
          padding: 0,
          width: 'calc(100% - 2px)',
        }}
      >
        <div style={{padding: '16px'}}>
          <a
            href={permalink}
            target="_blank"
            rel="noreferrer noopener"
            style={{
              color: '#3897f0',
              fontFamily: 'Arial,sans-serif',
              fontSize: '14px',
              fontWeight: 550,
              lineHeight: '18px',
              textDecoration: 'none',
            }}
          >
            View this post on Instagram
          </a>
        </div>
      </blockquote>
    </div>
  )
}
