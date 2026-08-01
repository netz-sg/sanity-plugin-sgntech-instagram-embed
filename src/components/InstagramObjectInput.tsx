import {Card, Stack, Text} from '@sanity/ui'
import {type ObjectInputProps} from 'sanity'

import {parseInstagramInput} from '../lib/parseInstagram'
import {InstagramEmbed} from './InstagramEmbed'

interface InstagramObjectValue {
  url?: string
  captioned?: boolean
}

/**
 * Object input for the `instagramPost` type: the regular fields, plus a live
 * render of the post underneath so editors can confirm they picked the right one.
 */
export function InstagramObjectInput(props: ObjectInputProps): React.JSX.Element {
  return <InstagramObjectInputWithOptions {...props} showEmbedPreview />
}

function InstagramObjectInputWithOptions(
  props: ObjectInputProps & {showEmbedPreview: boolean},
): React.JSX.Element {
  const {renderDefault, showEmbedPreview} = props
  const value = props.value as InstagramObjectValue | undefined
  const parsed = value?.url ? parseInstagramInput(value.url) : null

  return (
    <Stack gap={4}>
      {renderDefault(props)}

      {showEmbedPreview && parsed && (
        <Card padding={3} radius={2} tone="transparent" border>
          <Stack gap={3}>
            <Text size={1} muted>
              Preview
            </Text>
            <InstagramEmbed
              key={`${parsed.permalink}:${value?.captioned ? 'captioned' : 'plain'}`}
              url={parsed.permalink}
              captioned={value?.captioned}
            />
          </Stack>
        </Card>
      )}
    </Stack>
  )
}

/**
 * Builds an object input bound to the plugin options.
 */
export function createInstagramObjectInput(options: {
  showEmbedPreview: boolean
}): (props: ObjectInputProps) => React.JSX.Element {
  const {showEmbedPreview} = options
  return function BoundInstagramObjectInput(props: ObjectInputProps) {
    return <InstagramObjectInputWithOptions {...props} showEmbedPreview={showEmbedPreview} />
  }
}
