import { mount, createLocalVue } from '@vue/test-utils'
import Vuex from 'vuex'
import StreamItem from './StreamItem.vue'
import { storeConfig } from '../../../store/store'
import { streams, favorites } from '../../../mockData/mockData'
import {cloneDeep} from 'lodash'

let wrapper
let store
const localVue = createLocalVue()
localVue.use(Vuex)
const streamItem = streams[0]

beforeEach(() => {
  store = new Vuex.Store(cloneDeep(storeConfig))
  wrapper = mount(StreamItem, {
    propsData: {
      stream: cloneDeep(streamItem),
      numStreams: 1,
      hover: false,
      isFirstStream: true,
      favorites: []
    },
    store,
    localVue
  })
  store.commit('setStreams', cloneDeep([streamItem]))
  store.commit('setFavorites', [])
})

afterEach(() => {
  wrapper.destroy()
})

describe('StreamItem', () => {
  test('streamUrl', () => {
    expect(wrapper.vm.streamUrl).toBe(
      `https://www.twitch.tv/${streamItem.streamName}`
    )
  })

  test('YouTube live stream player', () => {
    const youtubeStream = Object.assign({}, streamItem, {
      streamName: 'dQw4w9WgXcQ',
      provider: 'youtube',
      streamType: 'video'
    })
    wrapper.setProps({ stream: youtubeStream })

    expect(wrapper.vm.streamUrl).toBe(
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    )
    expect(wrapper.find('iframe').attributes('src')).toContain(
      'youtube.com/embed/dQw4w9WgXcQ'
    )
    expect(wrapper.find('.provider-logo').attributes('alt')).toBe('YouTube')
    expect(wrapper.find(`#${streamItem.embedPlayerID}`).exists()).toBe(false)
  })

  test('YouTube channel embeds its live stream', () => {
    wrapper.setProps({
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

  test('shows the Twitch logo for legacy streams', () => {
    expect(wrapper.find('.provider-logo').attributes('alt')).toBe('Twitch')
  })

  test('favorited', () => {
    expect(wrapper.vm.favorited).toBe(false)

    wrapper.setProps({ favorites: favorites })
    
    expect(wrapper.vm.favorited).toBe(true)
  })

  test('favoriteChannel', () => {
    expect(store.state.streamFavorites).toStrictEqual([])

    // Favorite channel
    wrapper.find('.button--favorite').trigger('click')
    expect(store.state.streamFavorites[0].streamName).toBe(
      streamItem.streamName
    )
    wrapper.setProps({ favorites: cloneDeep(favorites) })

    // Unfavorite channel
    wrapper.find('.button--favorite').trigger('click')
    console.log(store.state.streamFavorites)
    expect(store.state.streamFavorites).toStrictEqual([])
  })

  test('stream', () => {
    expect(wrapper.find('.stream-player').attributes('id')).toBe(
      streamItem.embedPlayerID
    )
  })

  test('hover', () => {
    expect(wrapper.find('.control-bar').attributes('class')).not.toContain(
      'active'
    )

    wrapper.setProps({ hover: true })
    expect(wrapper.find('.control-bar').attributes('class')).toContain('active')
  })

  test('numstreams', () => {
    expect(wrapper.find('.handle').exists()).toBe(false)

    wrapper.setProps({ numStreams: 2 })
    expect(wrapper.find('.handle').exists()).toBe(true)
  })
})
