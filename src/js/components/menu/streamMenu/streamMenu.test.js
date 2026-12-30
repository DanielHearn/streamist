import { mount } from '@vue/test-utils'
import Vuex from 'vuex'
import StreamMenu from './StreamMenu.vue'
import { storeConfig } from '../../../store/store'
import { streams, favorites } from '../../../mockData'
import { cloneDeep } from 'lodash'

let wrapper
let store

beforeEach(() => {
  store = new Vuex.Store(cloneDeep(storeConfig))
  wrapper = mount(StreamMenu, {
    props: {
      streams: cloneDeep(streams),
      favorites: cloneDeep(favorites),
      smallInterface: false
    },
    global: { plugins: [store] }
  })
  store.commit('setStreams', cloneDeep(streams))
  store.commit('setFavorites', cloneDeep(favorites))
})

afterEach(() => {
  wrapper.unmount()
})

describe('StreamMenu', () => {
  test('streams', async () => {
    expect(wrapper.findAll('.list-item').length).toBe(streams.length)

    await wrapper.setProps({ streams: [] })

    expect(wrapper.findAll('.list-item').length).toBe(0)
  })

  test('favorited', async () => {
    const favorite = favorites[0]
    expect(wrapper.vm.favorited[`${favorite.provider || 'twitch'}:${favorite.streamName}`]).toBe(true)

    await wrapper.setProps({ favorites: [] })

    expect(wrapper.vm.favorited[favorites[0].streamName]).toBe(undefined)
  })

  test('addStream', async () => {
    store.commit('setStreams', [])
    expect(store.state.streams.length).toBe(0)

    wrapper.vm.addStream({ value: 'twitch', provider: 'twitch' })
    expect(store.state.streams.length).toBe(1)
    expect(store.state.streams[0].streamName).toBe('twitch')
  })

  test('add YouTube live URL', async () => {
    store.commit('setStreams', [])

    wrapper.vm.addStream({
      value: 'https://www.youtube.com/live/dQw4w9WgXcQ',
      provider: 'youtube'
    })

    expect(store.state.streams[0].streamName).toBe('dQw4w9WgXcQ')
    expect(store.state.streams[0].provider).toBe('youtube')
    expect(store.state.streams[0].streamType).toBe('video')
    expect(wrapper.vm.inputError).toBe('')
  })

  test('adds a YouTube channel ID', async () => {
    store.commit('setStreams', [])

    wrapper.vm.addStream({
      value: 'UC_x5XG1OV2P6uZZ5FSM9Ttw',
      provider: 'youtube'
    })

    expect(store.state.streams[0]).toMatchObject({
      streamName: 'UC_x5XG1OV2P6uZZ5FSM9Ttw',
      provider: 'youtube',
      streamType: 'channel'
    })
  })

  test('rejects a YouTube search URL', async () => {
    store.commit('setStreams', [])

    wrapper.vm.addStream({
      value: 'https://www.youtube.com/results?search_query=yogscast',
      provider: 'youtube'
    })

    expect(store.state.streams).toHaveLength(0)
    expect(wrapper.vm.inputError).toBeTruthy()
  })

  test('removeStream', async () => {
    expect(store.state.streams.length).toBe(streams.length)
    wrapper.vm.removeStream(streams[0])

    expect(store.state.streams.length).toBe(streams.length - 1)
  })

  test('favoriteStream', async () => {
    store.commit('setFavorites', [])
    await wrapper.setProps({ favorites: [] })

    expect(store.state.streamFavorites.length).toBe(0)

    wrapper.vm.favoriteStream(streams[0])
    expect(store.state.streamFavorites.length).toBe(1)
  })

  test('unfavoriteStream', async () => {
    store.commit('setFavorites', [streams[0]])
    await wrapper.setProps({ favorites: [streams[0]] })

    expect(store.state.streamFavorites.length).toBe(1)

    wrapper.vm.unfavoriteStream(streams[0])
    expect(store.state.streamFavorites.length).toBe(0)
  })
})
