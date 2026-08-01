import {InstagramEmbed, type InstagramEmbedProps} from './InstagramEmbed'

/**
 * Shape of the value stored in Sanity by this plugin's `instagramPost` object type.
 *
 * @public
 */
export interface InstagramPostValue {
  _type?: string
  _key?: string
  url?: string
  captioned?: boolean
}

/**
 * Portable Text block renderer for the `instagramPost` object type.
 *
 * @public
 */
export function InstagramPostBlock(props: {
  value: InstagramPostValue
  options?: Pick<InstagramEmbedProps, 'className' | 'maxWidth' | 'fallback'>
}): React.JSX.Element | null {
  const {value, options} = props
  if (!value?.url) return null

  return (
    <InstagramEmbed
      url={value.url}
      captioned={value.captioned}
      maxWidth={options?.maxWidth}
      className={options?.className}
      fallback={options?.fallback}
    />
  )
}

/**
 * Drop-in `components` fragment for `@portabletext/react`.
 *
 * @example
 * ```tsx
 * import {PortableText} from '@portabletext/react'
 * import {instagramPortableTextComponents} from 'sanity-plugin-sgntech-instagram-embed/render'
 *
 * <PortableText value={article.body} components={instagramPortableTextComponents} />
 * ```
 *
 * @public
 */
export const instagramPortableTextComponents = {
  types: {
    instagramPost: ({value}: {value: InstagramPostValue}) => <InstagramPostBlock value={value} />,
  },
}

/**
 * Same as {@link instagramPortableTextComponents}, but for a custom schema type
 * name or with fixed rendering options.
 *
 * @public
 */
export function createInstagramPortableTextComponents(options?: {
  typeName?: string
  className?: string
  maxWidth?: number
}): {types: Record<string, (props: {value: InstagramPostValue}) => React.JSX.Element | null>} {
  const {typeName = 'instagramPost', ...rest} = options || {}
  return {
    types: {
      [typeName]: ({value}: {value: InstagramPostValue}) => (
        <InstagramPostBlock value={value} options={rest} />
      ),
    },
  }
}
