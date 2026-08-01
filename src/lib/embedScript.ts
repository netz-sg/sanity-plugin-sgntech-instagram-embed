const SCRIPT_SRC = 'https://www.instagram.com/embed.js'
const SCRIPT_ID = 'sgntech-instagram-embed-script'

interface InstagramGlobal {
  Embeds?: {process?: () => void}
}

declare global {
  interface Window {
    instgrm?: InstagramGlobal
  }
}

let pending: Promise<void> | null = null

/**
 * Loads Instagram's `embed.js` once per document and resolves when it is ready.
 * Safe to call from several components; the script is shared.
 */
export function loadInstagramEmbedScript(): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve()
  }
  if (window.instgrm?.Embeds?.process) return Promise.resolve()
  if (pending) return pending

  pending = new Promise<void>((resolve, reject) => {
    const found = document.getElementById(SCRIPT_ID)
    const existing = found instanceof HTMLScriptElement ? found : null
    const script = existing || document.createElement('script')

    script.addEventListener('load', () => resolve(), {once: true})
    script.addEventListener(
      'error',
      () => {
        pending = null
        reject(new Error(`Failed to load ${SCRIPT_SRC}`))
      },
      {once: true},
    )

    if (!existing) {
      script.id = SCRIPT_ID
      script.async = true
      script.src = SCRIPT_SRC
      document.body.appendChild(script)
    }
  })

  return pending
}

/**
 * Asks Instagram's script to turn every `blockquote.instagram-media` on the page
 * into a rendered post. Instagram exposes no per-node API, so this is a no-op
 * for already-processed embeds.
 */
export function processInstagramEmbeds(): void {
  window.instgrm?.Embeds?.process?.()
}
