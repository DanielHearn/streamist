import { mount } from '@vue/test-utils'
import Vuex from 'vuex'
import StreamItem from './StreamItem.vue'
import { storeConfig } from '../../../store/store'
import { streams, favorites } from '../../../mockData/mockData'
import {cloneDeep} from 'lodash'

let wrapper
let store
const streamItem = streams[0]

beforeEach(() => {
  store = new Vuex.Store(cloneDeep(storeConfig))
  wrapper = mount(StreamItem, {
    props: {
      stream: cloneDeep(streamItem),
      numStreams: 1,
      hover: false,
      isFirstStream: true,
      favorites: []
    },
    global: { plugins: [store] }
  })
  store.commit('setStreams', cloneDeep([streamItem]))
  store.commit('setFavorites', [])
})

afterEach(() => {
  wrapper.unmount()
})

describe('StreamItem', () => {
  test('streamUrl', async () => {
    expect(wrapper.vm.streamUrl).toBe(
      `https://www.twitch.tv/${streamItem.streamName}`
    )
  })

  test('YouTube live stream player', async () => {
    const youtubeStream = Object.assign({}, streamItem, {
      streamName: 'dQw4w9WgXcQ',
      provider: 'youtube',
      streamType: 'video'
    })
    await wrapper.setProps({ stream: youtubeStream })

    expect(wrapper.vm.streamUrl).toBe(
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    )
    expect(wrapper.find('iframe').attributes('src')).toContain(
      'youtube.com/embed/dQw4w9WgXcQ'
    )
    expect(wrapper.find('.provider-logo').attributes('alt')).toBe('YouTube')
    expect(wrapper.find(`#${streamItem.embedPlayerID}`).exists()).toBe(false)
  })

  test('YouTube channel embeds its live stream', async () => {
    await wrapper.setProps({
      stream: Object.assign({}, streamItem, {
        streamName: 'UC_x5XG1OV2P6uZZ5FSM9Ttw',
        provider: 'youtube',
        streamType: 'channel'
      })
    })

    expect(wrapper.vm.streamUrl).toBe(
      'https://www.youtube.com/channel/UC_x5XG1OV2P6uZZ5FSM9Ttw/live'
    )
    expect(wrapper.find('iframe').attributes('src')).toContain(
      'youtube.com/embed/live_stream?channel=UC_x5XG1OV2P6uZZ5FSM9Ttw'
    )
  })

  test('shows the Twitch logo for legacy streams', async () => {
    expect(wrapper.find('.provider-logo').attributes('alt')).toBe('Twitch')
  })

  test('favorited', async () => {
    expect(wrapper.vm.favorited).toBe(false)

    await wrapper.setProps({ favorites: favorites })
    
    expect(wrapper.vm.favorited).toBe(true)
  })

  test('favoriteChannel', async () => {
    expect(store.state.streamFavorites).toStrictEqual([])

    // Favorite channel
    await wrapper.find('.button--favorite').trigger('click')
    expect(store.state.streamFavorites[0].streamName).toBe(
      streamItem.streamName
    )
    await wrapper.setProps({ favorites: cloneDeep(favorites) })

    // Unfavorite channel
    await wrapper.find('.button--favorite').trigger('click')
    console.log(store.state.streamFavorites)
    expect(store.state.streamFavorites).toStrictEqual([])
  })

  test('stream', async () => {
    expect(wrapper.find('.stream-player').attributes('id')).toBe(
      streamItem.embedPlayerID
    )
  })

  test('hover', async () => {
    expect(wrapper.find('.control-bar').attributes('class')).not.toContain(
      'active'
    )

    await wrapper.setProps({ hover: true })
    expect(wrapper.find('.control-bar').attributes('class')).toContain('active')
  })

  test('numstreams', async () => {
    expect(wrapper.find('.handle').exists()).toBe(false)

    await wrapper.setProps({ numStreams: 2 })
    expect(wrapper.find('.handle').exists()).toBe(true)
  })
})
