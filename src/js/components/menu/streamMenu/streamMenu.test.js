import { mount, createLocalVue } from '@vue/test-utils'
import Vuex from 'vuex'
import StreamMenu from './StreamMenu.vue'
import { storeConfig } from '../../../store/store'
import { streams, favorites } from '../../../mockData'
import { cloneDeep } from 'lodash'

let wrapper
let store
const localVue = createLocalVue()
localVue.use(Vuex)

beforeEach(() => {
  store = new Vuex.Store(cloneDeep(storeConfig))
  wrapper = mount(StreamMenu, {
    propsData: {
      streams: cloneDeep(streams),
      favorites: cloneDeep(favorites),
      smallInterface: false
    },
    store,
    localVue
  })
  store.commit('setStreams', cloneDeep(streams))
  store.commit('setFavorites', cloneDeep(favorites))
})

afterEach(() => {
  wrapper.destroy()
})

describe('StreamMenu', () => {
  test('streams', () => {
    expect(wrapper.findAll('.list-item').length).toBe(streams.length)

    wrapper.setProps({ streams: [] })

    expect(wrapper.findAll('.list-item').length).toBe(0)
  })

  test('favorited', () => {
    expect(wrapper.vm.favorited[favorites[0].streamName]).toBe(true)

    wrapper.setProps({ favorites: [] })

    expect(wrapper.vm.favorited[favorites[0].streamName]).toBe(undefined)
  })

  test('addStream', () => {
    store.commit('setStreams', [])
    expect(store.state.streams.length).toBe(0)

    wrapper.vm.addStream({ value: 'twitch', provider: 'twitch' })
    expect(store.state.streams.length).toBe(1)
    expect(store.state.streams[0].streamName).toBe('twitch')
  })

  test('add YouTube live URL', () => {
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

  test('adds a YouTube channel ID', () => {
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

  test('rejects a YouTube search URL', () => {
    store.commit('setStreams', [])

    wrapper.vm.addStream({
      value: 'https://www.youtube.com/results?search_query=yogscast',
      provider: 'youtube'
    })

    expect(store.state.streams).toHaveLength(0)
    expect(wrapper.vm.inputError).toBeTruthy()
  })

  test('removeStream', () => {
    expect(store.state.streams.length).toBe(streams.length)
    wrapper.vm.removeStream(streams[0])

    expect(store.state.streams.length).toBe(streams.length - 1)
  })

  test('favoriteStream', () => {
    store.commit('setFavorites', [])
    wrapper.setProps({ favorites: [] })

    expect(store.state.streamFavorites.length).toBe(0)

    wrapper.vm.favoriteStream(streams[0])
    expect(store.state.streamFavorites.length).toBe(1)
  })

  test('unfavoriteStream', () => {
    store.commit('setFavorites', [streams[0]])
    wrapper.setProps({ favorites: [streams[0]] })

    expect(store.state.streamFavorites.length).toBe(1)

    wrapper.vm.unfavoriteStream(streams[0])
    expect(store.state.streamFavorites.length).toBe(0)
  })
})
