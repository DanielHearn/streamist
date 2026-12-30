import { buildShareQuery, parseShareSettings, parseStreamInput } from './utilities'

describe('parseStreamInput', () => {
  test.each([
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtu.be/dQw4w9WgXcQ?t=10',
    'https://www.youtube.com/live/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/dQw4w9WgXcQ'
  ])('accepts YouTube video URL %s', input => {
    expect(parseStreamInput(input)).toEqual({
      streamName: 'dQw4w9WgXcQ',
      provider: 'youtube',
      streamType: 'video'
    })
  })

  test('keeps bare channel names as Twitch streams', async () => {
    expect(parseStreamInput('lirik')).toEqual({
      streamName: 'lirik',
      provider: 'twitch'
    })
  })

  test('extracts a Twitch channel from its URL when selected', async () => {
    expect(parseStreamInput('https://www.twitch.tv/lirik', 'twitch')).toEqual({
      streamName: 'lirik',
      provider: 'twitch'
    })
  })

  test('accepts a YouTube video ID when YouTube is selected', async () => {
    expect(parseStreamInput('dQw4w9WgXcQ', 'youtube')).toEqual({
      streamName: 'dQw4w9WgXcQ',
      provider: 'youtube',
      streamType: 'video'
    })
  })

  test.each([
    'UC_x5XG1OV2P6uZZ5FSM9Ttw',
    'https://www.youtube.com/channel/UC_x5XG1OV2P6uZZ5FSM9Ttw',
    'https://www.youtube.com/channel/UC_x5XG1OV2P6uZZ5FSM9Ttw/live'
  ])('accepts a YouTube channel ID or URL %s', input => {
    expect(parseStreamInput(input, 'youtube')).toEqual({
      streamName: 'UC_x5XG1OV2P6uZZ5FSM9Ttw',
      provider: 'youtube',
      streamType: 'channel'
    })
  })

  test('recognizes a bare YouTube channel ID without a provider selection', async () => {
    expect(parseStreamInput('UC_x5XG1OV2P6uZZ5FSM9Ttw')).toEqual({
      streamName: 'UC_x5XG1OV2P6uZZ5FSM9Ttw',
      provider: 'youtube',
      streamType: 'channel'
    })
  })

  test.each([
    'yogscast',
    '@yogscast',
    'https://www.youtube.com/yogscast',
    'https://www.youtube.com/@yogscast'
  ])('rejects a YouTube handle or custom URL %s', input => {
    expect(parseStreamInput(input, 'youtube')).toBeNull()
  })

  test('rejects an input that does not match the selected platform', async () => {
    expect(
      parseStreamInput('https://youtu.be/dQw4w9WgXcQ', 'twitch')
    ).toBeNull()
    expect(parseStreamInput('lirik', 'youtube')).toBeNull()
  })

  test.each([
    'https://www.youtube.com/watch?v=not-a-video-id',
    'https://www.youtube.com/results?search_query=yogscast',
    'https://example.com/watch?v=dQw4w9WgXcQ'
  ])('rejects unsupported stream input %s', input => {
    expect(parseStreamInput(input)).toBeNull()
  })
})

test('shares YouTube streams alongside legacy Twitch channel links', async () => {
  const query = buildShareQuery([
    { streamName: 'dQw4w9WgXcQ', provider: 'youtube' },
    {
      streamName: 'UC_x5XG1OV2P6uZZ5FSM9Ttw',
      provider: 'youtube',
      streamType: 'channel'
    },
    { streamName: 'lirik' }
  ])

  expect(new URLSearchParams(query).get('stream')).toBe(
    'youtube:dQw4w9WgXcQ,youtube-channel:UC_x5XG1OV2P6uZZ5FSM9Ttw,lirik'
  )
})

describe('shared link settings', () => {
  const streams = [{ streamName: 'lirik' }, { streamName: 'shroud' }]

  test('round trips the settings', () => {
    const query = buildShareQuery(streams, {
      layout: 'rows',
      chat: 'left',
      chats: ['shroud', 'lirik'],
      hideInterface: true
    })

    expect(parseShareSettings(query)).toEqual({
      layout: { id: 'rows', name: 'Rows' },
      chat: 'left',
      chats: ['shroud', 'lirik'],
      hideInterface: true
    })
  })

  test('leaves out open chats when chat is hidden', () => {
    const query = buildShareQuery(streams, { chat: 'off', chats: ['lirik'] })

    expect(parseShareSettings(query)).toEqual({ chat: 'off' })
  })

  test('has no query without streams', () => {
    expect(buildShareQuery([], { layout: 'rows' })).toBe('')
  })

  test('ignores unrecognised values', () => {
    expect(
      parseShareSettings('?layout=nope&chat=top&chats=a%20b,&nav=yes')
    ).toEqual({})
  })
})
