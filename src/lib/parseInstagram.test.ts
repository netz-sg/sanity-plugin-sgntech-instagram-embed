import {describe, expect, it} from 'vitest'

import {isInstagramInput, parseInstagramInput} from './parseInstagram'

const EMBED_CODE = `<blockquote class="instagram-media" data-instgrm-captioned data-instgrm-permalink="https://www.instagram.com/p/DbdPtqcDQs3/?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"><div style="padding:16px;"><a href="https://www.instagram.com/p/DbdPtqcDQs3/?utm_source=ig_embed" target="_blank">View</a></div></blockquote>
<script async src="//www.instagram.com/embed.js"></script>`

describe('parseInstagramInput', () => {
  it('reads the permalink out of a full embed code', () => {
    expect(parseInstagramInput(EMBED_CODE)).toEqual({
      id: 'DbdPtqcDQs3',
      kind: 'p',
      permalink: 'https://www.instagram.com/p/DbdPtqcDQs3/',
    })
  })

  it('strips tracking parameters from a share URL', () => {
    expect(
      parseInstagramInput('https://www.instagram.com/p/DbdPtqcDQs3/?utm_source=ig_web_copy_link')
        ?.permalink,
    ).toBe('https://www.instagram.com/p/DbdPtqcDQs3/')
  })

  it('normalizes /reels/ to /reel/', () => {
    expect(parseInstagramInput('https://www.instagram.com/reels/Cx1y2z3AbC/')).toEqual({
      id: 'Cx1y2z3AbC',
      kind: 'reel',
      permalink: 'https://www.instagram.com/reel/Cx1y2z3AbC/',
    })
  })

  it('handles IGTV links', () => {
    expect(parseInstagramInput('https://www.instagram.com/tv/AbC-123_x/')?.kind).toBe('tv')
  })

  it('handles links carrying a profile segment', () => {
    expect(
      parseInstagramInput('https://www.instagram.com/nocturnalmelancholic/p/DbdPtqcDQs3/')?.id,
    ).toBe('DbdPtqcDQs3')
  })

  it('accepts URLs without protocol or www', () => {
    expect(parseInstagramInput('instagram.com/p/DbdPtqcDQs3')?.permalink).toBe(
      'https://www.instagram.com/p/DbdPtqcDQs3/',
    )
  })

  it('trims surrounding whitespace', () => {
    expect(parseInstagramInput('  https://www.instagram.com/p/DbdPtqcDQs3/  ')?.id).toBe(
      'DbdPtqcDQs3',
    )
  })

  it('returns null for anything else', () => {
    expect(parseInstagramInput('')).toBeNull()
    expect(parseInstagramInput('https://example.com/p/DbdPtqcDQs3/')).toBeNull()
    expect(parseInstagramInput('https://www.instagram.com/nocturnalmelancholic/')).toBeNull()
    expect(parseInstagramInput('just some text')).toBeNull()
  })
})

describe('isInstagramInput', () => {
  it('mirrors parseInstagramInput', () => {
    expect(isInstagramInput(EMBED_CODE)).toBe(true)
    expect(isInstagramInput('nope')).toBe(false)
  })
})
