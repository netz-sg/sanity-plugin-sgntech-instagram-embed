import '@sanity/ui/styles.css'
import {definePlugin} from 'sanity'

import {createInstagramPostType, type InstagramPostTypeOptions} from './schema/instagramPost'

/**
 * Configuration for {@link instagramEmbed}.
 *
 * @public
 */
export type InstagramEmbedConfig = InstagramPostTypeOptions

/**
 * Adds an `instagramPost` block to Sanity Studio, so editors can drop an
 * Instagram post, reel or IGTV video anywhere inside an article.
 *
 * Register the block in the Portable Text field it should be available in:
 *
 * ```ts
 * import {defineArrayMember, defineConfig, defineField} from 'sanity'
 * import {instagramEmbed} from 'sanity-plugin-sgntech-instagram-embed'
 *
 * export default defineConfig({
 *   plugins: [instagramEmbed()],
 *   schema: {
 *     types: [
 *       {
 *         type: 'document',
 *         name: 'article',
 *         fields: [
 *           defineField({
 *             type: 'array',
 *             name: 'body',
 *             of: [defineArrayMember({type: 'block'}), defineArrayMember({type: 'instagramPost'})],
 *           }),
 *         ],
 *       },
 *     ],
 *   },
 * })
 * ```
 *
 * @public
 */
export const instagramEmbed = definePlugin<InstagramEmbedConfig | void>((config) => {
  const options = config || {}

  return {
    name: 'sanity-plugin-sgntech-instagram-embed',
    schema: {
      types: [createInstagramPostType(options)],
    },
  }
})

export {InstagramEmbed, type InstagramEmbedProps} from './components/InstagramEmbed'
export {
  createInstagramPortableTextComponents,
  InstagramPostBlock,
  instagramPortableTextComponents,
  type InstagramPostValue,
} from './components/portableText'
export {
  isInstagramInput,
  type InstagramPostKind,
  parseInstagramInput,
  type ParsedInstagramPost,
} from './lib/parseInstagram'
export {createInstagramPostType, type InstagramPostTypeOptions} from './schema/instagramPost'
