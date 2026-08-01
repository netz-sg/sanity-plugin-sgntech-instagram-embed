import {defineField, defineType} from 'sanity'

import {InstagramIcon} from '../components/InstagramIcon'
import {createInstagramObjectInput} from '../components/InstagramObjectInput'
import {InstagramUrlInput} from '../components/InstagramUrlInput'
import {isInstagramInput, parseInstagramInput} from '../lib/parseInstagram'

/**
 * Options for {@link createInstagramPostType}.
 *
 * @public
 */
export interface InstagramPostTypeOptions {
  /** Schema type name. Defaults to `instagramPost`. */
  name?: string
  /** Title shown in the "Add item" menu of the editor. Defaults to `Instagram post`. */
  title?: string
  /** Initial value of the "Show caption" field. Defaults to `false`. */
  captionedByDefault?: boolean
  /** Render the post inside the editor while it is open. Defaults to `true`. */
  showEmbedPreview?: boolean
}

/**
 * Creates the `instagramPost` object type. Use this directly if you want the type
 * without installing the plugin, for example inside another plugin.
 *
 * @public
 */
export function createInstagramPostType(options: InstagramPostTypeOptions = {}) {
  const {
    name = 'instagramPost',
    title = 'Instagram post',
    captionedByDefault = false,
    showEmbedPreview = true,
  } = options

  return defineType({
    name,
    title,
    type: 'object',
    icon: InstagramIcon,
    fields: [
      defineField({
        name: 'url',
        title: 'Post URL or embed code',
        description:
          'Paste the link to an Instagram post, reel or IGTV video — or the full embed code. It is stored as a clean permalink.',
        type: 'string',
        components: {input: InstagramUrlInput},
        validation: (rule) =>
          rule.required().custom((value) => {
            if (typeof value !== 'string' || !value.trim()) return 'A post URL is required'
            return isInstagramInput(value) || 'Not an Instagram post URL or embed code'
          }),
      }),
      defineField({
        name: 'captioned',
        title: 'Show caption',
        description: "Include the post's caption below the image.",
        type: 'boolean',
        initialValue: captionedByDefault,
      }),
    ],
    components: {
      input: createInstagramObjectInput({showEmbedPreview}),
    },
    preview: {
      select: {url: 'url', captioned: 'captioned'},
      prepare({url, captioned}: {url?: string; captioned?: boolean}) {
        const parsed = url ? parseInstagramInput(url) : null
        const kind = parsed?.kind === 'reel' ? 'Reel' : parsed?.kind === 'tv' ? 'IGTV' : 'Post'
        return {
          title: parsed ? `Instagram ${kind} · ${parsed.id}` : 'Instagram post (no URL yet)',
          subtitle: captioned ? 'With caption' : 'Without caption',
          media: InstagramIcon,
        }
      },
    },
  })
}
