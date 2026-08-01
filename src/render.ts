/**
 * Framework-side entry point: React components for rendering the posts that were
 * embedded in the Studio. This entry does not import `sanity`, so it can be used
 * in a Next.js, Remix or Astro app without pulling the Studio into the bundle.
 *
 * ```ts
 * import {InstagramEmbed} from 'sanity-plugin-sgntech-instagram-embed/render'
 * ```
 *
 * @packageDocumentation
 */

export {InstagramEmbed, type InstagramEmbedProps} from './components/InstagramEmbed'
export {
  createInstagramPortableTextComponents,
  InstagramPostBlock,
  instagramPortableTextComponents,
  type InstagramPostValue,
} from './components/portableText'
export {loadInstagramEmbedScript, processInstagramEmbeds} from './lib/embedScript'
export {
  isInstagramInput,
  type InstagramPostKind,
  parseInstagramInput,
  type ParsedInstagramPost,
} from './lib/parseInstagram'
