import { config } from './../config'
import {
  setStoredOptions,
  setStoredPresets,
  setStoredFavorites,
  setStoredHistory
} from './../storage'
import { generateID, createStreamObject } from './../utilities'

const getStreamProvider = stream => stream.provider || 'twitch'

export const mutations = {
  setSmallInterface (state, value) {
    state.smallInterface = value
  },
  setTopStreams (state, topStreams) {
    state.topStreams = topStreams
  },
  setTwitchGameInfo (state, twitchGameInfo) {
    state.twitchGameInfo = twitchGameInfo
  },
  setAccessToken (state, accessToken) {
    state.accessToken = accessToken
  },

  addStreamFromName (state, stream) {
    const streamObj =
      typeof stream === 'string'
        ? createStreamObject(stream, generateID())
        : createStreamObject(
            stream.streamName,
            generateID(),
            stream.provider,
            stream.streamType
          )
    this.commit('addStream', streamObj)
    this.commit('addStreamToHistory', streamObj)
  },
  addStream (state, streamObj) {
    const stream = Object.assign({}, streamObj)
    stream.embedPlayerID = `embed-player-${stream.streamName}-${stream.id}`
    state.streams.push(stream)
  },
  removeStream (state, streamObj) {
    state.streams = state.streams.filter(stream => stream.id !== streamObj.id)
  },
  setStreams (state, streams) {
    state.streams = streams
  },

  setOptions (state, options) {
    if(!options.popularStreamLanguages) {
      options.popularStreamLanguages = [{value: 'en', label: 'English'}]
    }
    state.options = options
    setStoredOptions(options)
  },

  // Applies the settings from a shared link to the current view only. Nothing is
  // saved here, but any later setOptions call saves the whole options object, so
  // the link's settings become the viewer's preferences once they change something.
  applySharedSettings (state, { layout, chat, hideInterface }) {
    const options = state.options
    if (layout) {
      options.currentLayout = layout
    }
    if (chat) {
      options.chatVisible = chat !== 'off'
      if (chat !== 'off') {
        options.chatLocation = chat
        // Small screens can't show the menu and chat at the same time
        if (state.smallInterface) {
          options.menuVisible = false
        }
      }
    }
    if (hideInterface) {
      options.navVisible = false
    }
  },

  addStreamToHistory: function (state, streamObj) {
    const stream = Object.assign({}, streamObj)
    delete stream.embedPlayerID

    let newHistory = state.streamHistory
    // Stop duplicate channels in history
    newHistory = newHistory.filter(streamHistory => {
      return (
        streamHistory.streamName !== stream.streamName ||
        getStreamProvider(streamHistory) !== getStreamProvider(stream)
      )
    })

    // Limit the amount of history items
    if (newHistory.length < config.maxHistoryLength) {
      newHistory = newHistory.concat([stream])
    } else {
      newHistory = newHistory.slice(1, newHistory.length).concat([stream])
    }
    state.streamHistory = newHistory
    setStoredHistory(newHistory)
  },
  setHistory (state, history) {
    state.streamHistory = history
    setStoredHistory(history)
  },

  addStreamToFavorites: function (state, streamObj) {
    const stream = Object.assign({}, streamObj)
    delete stream.embedPlayerID

    let newFavorites = state.streamFavorites
    newFavorites = newFavorites.filter(streamFavorite => {
      return (
        streamFavorite.streamName !== stream.streamName ||
        getStreamProvider(streamFavorite) !== getStreamProvider(stream)
      )
    })

    newFavorites = newFavorites.concat([stream])
    state.streamFavorites = newFavorites
    setStoredFavorites(newFavorites)
  },
  removeStreamFromFavorites: function (state, streamObj) {
    const newFavorites = state.streamFavorites.filter(streamFavorite => {
      return (
        streamFavorite.streamName !== streamObj.streamName ||
        getStreamProvider(streamFavorite) !== getStreamProvider(streamObj)
      )
    })
    state.streamFavorites = newFavorites
    setStoredFavorites(newFavorites)
  },
  setFavorites (state, favorites) {
    state.streamFavorites = favorites
    setStoredFavorites(favorites)
  },

  setPresets (state, presets) {
    state.streamPresets = presets
    setStoredPresets(presets)
  },
  addPresetToPresets (state, preset) {
    if (preset.streams) {
      for (let i = 0; i < preset.streams.length; i++) {
        delete preset.streams[i].embedPlayerID
      }
    }
    state.streamPresets = state.streamPresets.concat(preset)
    setStoredPresets(state.streamPresets)
  },
  removePresetFromPresets: function (state, preset) {
    state.streamPresets = state.streamPresets.filter(
      streamPreset => streamPreset.id !== preset.id
    )
    setStoredPresets(state.streamPresets)
  },
  updatePreset (state, updatedPreset) {
    const updatedPresets = state.streamPresets
    for (let i = 0; i < updatedPresets.length; i++) {
      const preset = updatedPresets[i]
      if (preset.id === updatedPreset.id) {
        preset.name = updatedPreset.name
        preset.streams = updatedPreset.streams
      }
    }
    state.streamPresets = updatedPresets
    setStoredPresets(updatedPresets)
  },
  setPopularStreams (state, streams) {
    state.popularStreams = streams
  },
  // 'idle' | 'loading' | 'ready' | 'empty' | 'error'
  setPopularStreamsStatus (state, status) {
    state.popularStreamsStatus = status
  },
  setTopStreamsRetrieved (state, value) {
    state.topStreamsRetrieved = value
  }
}

export const storeConfig = {
  state: {
    streams: [],
    streamHistory: [],
    streamPresets: [],
    streamFavorites: [],
    accessToken: '',
    topStreams: [],
    topStreamsRetrieved: false,
    twitchGameInfo: [],
    popularStreams: [],
    popularStreamsStatus: 'idle',
    smallInterface: false,
    options: {
      chatVisible: true,
      menuVisible: true,
      navVisible: true,
      startMuted: true,
      chatLocation: 'right',
      currentLayout: { id: 'grid', name: 'Grid' },
      popularStreamLanguages: [{ "value": "en", "label": "English" }]
    }
  },
  mutations
}
