import {Box, Card, Stack, Text, TextArea} from '@sanity/ui'
import {Code} from '@sanity/ui/code'
import {useCallback, type ChangeEvent} from 'react'
import {set, type StringInputProps, unset} from 'sanity'

import {parseInstagramInput} from '../lib/parseInstagram'

/**
 * Input for the `url` field. Accepts either a post URL or a full Instagram embed
 * code and stores the canonical permalink, so editors can paste whatever
 * Instagram's share dialog gave them.
 */
export function InstagramUrlInput(props: StringInputProps): React.JSX.Element {
  const {onChange, value = '', elementProps} = props

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      const next = event.currentTarget.value
      if (!next.trim()) {
        onChange(unset())
        return
      }
      const parsed = parseInstagramInput(next)
      // Keep the raw text while it is not recognizable yet, so validation can
      // explain the problem instead of silently discarding the paste.
      onChange(set(parsed ? parsed.permalink : next))
    },
    [onChange],
  )

  const parsed = parseInstagramInput(value)

  return (
    <Stack gap={3}>
      <TextArea
        {...elementProps}
        value={value}
        onChange={handleChange}
        rows={2}
        placeholder="https://www.instagram.com/p/… or paste the embed code"
      />

      {parsed && (
        <Card padding={3} radius={2} tone="positive" border>
          <Stack gap={2}>
            <Text size={1} weight="medium">
              {parsed.kind === 'reel' ? 'Reel' : parsed.kind === 'tv' ? 'IGTV' : 'Post'} ·{' '}
              {parsed.id}
            </Text>
            <Box>
              <Code size={0}>{parsed.permalink}</Code>
            </Box>
          </Stack>
        </Card>
      )}
    </Stack>
  )
}
