import { config, defaultData } from './../config'

export const generateID = function () {
  return Math.random()
    .toString(36)
    .slice(5)
}

export const shuffleArray = function (array) {
  const tempArray = array.slice()
  for (var i = tempArray.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1))
    var temp = tempArray[i]
    tempArray[i] = tempArray[j]
    tempArray[j] = temp
  }
  return tempArray
}

export const getDefault = function (field) {
  if (defaultData[field]) {
    // Naive deepclone that won't clone functions
    return JSON.parse(JSON.stringify(defaultData[field]))
  } else {
    return undefined
  }
}

export const log = function (output) {
  if (config.logging) {
    console.log(output)
  }
}

export const warn = function (output) {
  if (config.logging) {
    console.warn(output)
  }
}

export const getUsernameFromThumbnail = function (url) {
  const urlMatch = url.match(/live_user_(.+)-/)
  if (urlMatch) {
    return urlMatch.pop()
  }
  return ''
}

export const createStreamObject = function (
  streamName,
  id,
  provider,
  streamType
) {
  const stream = {
    streamName: streamName,
    id: id,
    dateAdded: new Date().toISOString()
  }
  if (provider) {
    stream.provider = provider
  }
  if (streamType) {
    stream.streamType = streamType
  }
  return stream
}

export const parseStreamInput = function (input, provider) {
  if (typeof input !== 'string') {
    return null
  }
  const value = input.trim()
  if (!value) {
    return null
  }

  const isYouTubeUrl =
    /^(https?:\/\/)?(?:(?:www|m)\.)?(youtube\.com|youtu\.be)(\/|$)/i.test(
      value
    )
  const isYouTubeChannelId = /^UC[A-Za-z0-9_-]{22}$/.test(value)
  const isKickUrl = /^(https?:\/\/)?(?:www\.)?kick\.com(\/|$)/i.test(value)
  const selectedProvider =
    provider ||
    (isYouTubeUrl || isYouTubeChannelId
      ? 'youtube'
      : isKickUrl
        ? 'kick'
        : 'twitch')

  if (selectedProvider === 'youtube') {
    let channelId
    let videoId

    if (isYouTubeUrl) {
      let url
      try {
        url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
      } catch {
        return null
      }

      const host = url.hostname.toLowerCase()
      if (
        !['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'].includes(host)
      ) {
        return null
      }

      if (host === 'youtu.be') {
        videoId = url.pathname.split('/')[1]
      } else if (url.pathname === '/watch') {
        videoId = url.searchParams.get('v')
      } else {
        const pathParts = url.pathname.split('/').filter(Boolean)
        const videoPathMatch = url.pathname.match(/^\/(?:live|embed)\/([^/]+)/)
        if (videoPathMatch) {
          videoId = videoPathMatch[1]
        } else if (
          pathParts[0] === 'channel' &&
          pathParts[1] &&
          /^UC[A-Za-z0-9_-]{22}$/.test(pathParts[1])
        ) {
          channelId = pathParts[1]
        }
      }
    } else if (/^[A-Za-z0-9_-]{11}$/.test(value)) {
      videoId = value
    } else if (isYouTubeChannelId) {
      channelId = value
    }

    if (videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId)) {
      return { streamName: videoId, provider: 'youtube', streamType: 'video' }
    }
    if (channelId) {
      return {
        streamName: channelId,
        provider: 'youtube',
        streamType: 'channel'
      }
    }
    return null
  }

  if (selectedProvider === 'kick') {
    let kickChannel = value
    if (isKickUrl) {
      let url
      try {
        url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
      } catch {
        return null
      }
      if (!['kick.com', 'www.kick.com'].includes(url.hostname.toLowerCase())) {
        return null
      }
      kickChannel = url.pathname.split('/').filter(Boolean)[0]
    }
    if (!kickChannel || !/^[A-Za-z0-9_-]{1,64}$/.test(kickChannel)) {
      return null
    }
    return { streamName: kickChannel, provider: 'kick' }
  }

  if (selectedProvider !== 'twitch') {
    return null
  }

  let channelName = value
  if (/^(https?:\/\/)?(?:(?:www|m)\.)?twitch\.tv\//i.test(value)) {
    let url
    try {
      url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    } catch {
      return null
    }
    if (!['twitch.tv', 'www.twitch.tv', 'm.twitch.tv'].includes(url.hostname.toLowerCase())) {
      return null
    }
    channelName = url.pathname.split('/').filter(Boolean)[0]
  }
  if (!channelName || !/^[A-Za-z0-9_]+$/.test(channelName)) {
    return null
  }
  return { streamName: channelName, provider: 'twitch' }
}

// Builds the query string for a shareable link. Settings are only included when
// there are streams to apply them to, so an empty page keeps a clean address.
export const buildShareQuery = function (streams, settings = {}) {
  const channelString = streams
    .filter(stream => stream)
    .map(stream => {
      if (stream.provider === 'youtube') {
        return stream.streamType === 'channel'
          ? `youtube-channel:${stream.streamName}`
          : `youtube:${stream.streamName}`
      }
      if (stream.provider === 'kick') {
        return `kick:${stream.streamName}`
      }
      return String(stream.streamName)
    })
    .join(',')
  if (!channelString) {
    return ''
  }

  const params = new URLSearchParams({ stream: channelString })
  const { layout, chat, chats, hideInterface } = settings
  if (layout) {
    params.set('layout', layout)
  }
  if (chat) {
    params.set('chat', chat)
  }
  if (chat !== 'off' && chats && chats.length) {
    params.set('chats', chats.join(','))
  }
  if (hideInterface) {
    params.set('nav', 'hidden')
  }
  return `?${params.toString()}`
}

// Reads the settings from a shared link. Missing or unrecognised values are left
// out so that the viewer's own preferences still apply.
export const parseShareSettings = function (search) {
  const params = new URLSearchParams(search)
  const settings = {}

  const layout = config.availableLayouts.find(
    ({ id }) => id === params.get('layout')
  )
  if (layout) {
    settings.layout = { ...layout }
  }

  const chat = params.get('chat')
  if (['left', 'right', 'off'].includes(chat)) {
    settings.chat = chat
  }

  const chats = (params.get('chats') || '')
    .split(',')
    .filter(name => /^[A-Za-z0-9_]+$/.test(name))
  if (chats.length) {
    settings.chats = chats
  }

  if (params.get('nav') === 'hidden') {
    settings.hideInterface = true
  }
  return settings
}

// Replaces rather than pushes, so changing settings doesn't fill the back history
export const updateURL = function (query) {
  const url = `${window.location.protocol}//${window.location.host}${window.location.pathname}${query}`
  window.history.replaceState({ path: url }, '', url)
}

export const copyToClipboard = function (str) {
  const el = document.createElement('textarea') // Create a <textarea> element
  el.value = str // Set its value to the string that you want copied
  el.setAttribute('readonly', '') // Make it readonly to be tamper-proof
  el.style.position = 'absolute'
  el.style.left = '-9999px' // Move outside the screen to make it invisible
  document.body.appendChild(el) // Append the <textarea> element to the HTML document
  const selected =
    document.getSelection().rangeCount > 0 // Check if there is any content selected previously
      ? document.getSelection().getRangeAt(0) // Store selection if found
      : false // Mark as false to know no selection existed before
  el.select() // Select the <textarea> content
  let copied = false
  try {
    // Copy - only works as a result of a user action (e.g. click events)
    copied = document.execCommand('copy') === true
  } catch {
    copied = false
  }
  document.body.removeChild(el) // Remove the <textarea> element
  if (selected) {
    // If a selection existed before copying
    document.getSelection().removeAllRanges() // Unselect everything on the HTML document
    document.getSelection().addRange(selected) // Restore the original selection
  }
  return copied // true if the copy succeeded
}

export const toggleFullscreen = function () {
  if (
    !document.fullscreenElement &&
    !document.mozFullScreenElement &&
    !document.webkitFullscreenElement &&
    !document.msFullscreenElement
  ) {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen()
    } else if (document.documentElement.msRequestFullscreen) {
      document.documentElement.msRequestFullscreen()
    } else if (document.documentElement.mozRequestFullScreen) {
      document.documentElement.mozRequestFullScreen()
    } else if (document.documentElement.webkitRequestFullscreen) {
      document.documentElement.webkitRequestFullscreen(
        Element.ALLOW_KEYBOARD_INPUT
      )
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen()
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen()
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen()
    }
  }
}
