import { mount } from '@vue/test-utils'
import Vuex from 'vuex'
import PresetListing from './PresetListing.vue'
import { storeConfig } from './../../../store'
import { cloneDeep } from 'lodash'

let wrapper
let store
const preset = {
  name: 'preset',
  streams: [
    {
      streamName: 'twitch',
      id: 'tg86295t',
      dateAdded: '2019-07-22T17:25:31.977Z'
    },
    {
      streamName: 'twitchpresents',
      id: 'u7dza4zq',
      dateAdded: '2019-07-22T17:25:34.870Z'
    }
  ],
  id: '3vrrqsg'
}

beforeEach(() => {
  store = new Vuex.Store(cloneDeep(storeConfig))
  wrapper = mount(PresetListing, {
    props: {
      preset: cloneDeep(preset),
      editMode: false,
      smallInterface: false
    },
    global: { plugins: [store] }
  })
  store.commit('setPresets', cloneDeep([preset]))
})

afterEach(() => {
  wrapper.unmount()
})

describe('PresetListing', () => {
  test('editMode', async () => {
    expect(wrapper.find('.preset-listing-edit').exists()).toBe(false)

    await wrapper.setProps({ editMode: true })

    expect(wrapper.find('.preset-listing-edit').exists()).toBe(true)
  })

  test('emptyPresetName', async () => {
    expect(wrapper.vm.emptyPresetName).toBe(false)

    wrapper.vm.presetName = ''

    await wrapper.vm.$nextTick()

    expect(wrapper.vm.emptyPresetName).toBe(true)
  })

  test('nameChange', async () => {
    expect(wrapper.vm.presetName).toBe(preset.name)

    wrapper.vm.nameChange('preset 2')

    expect(wrapper.vm.presetName).toBe('preset 2')
  })

  test('deleteStreamFromPreset', async () => {
    await wrapper.setProps({ editMode: true })

    // Click stream delete button
    await wrapper.find('.preset-listing-item .button--tertiary').trigger('click')
    expect(wrapper.vm.preset.streams).toStrictEqual(
      cloneDeep([preset.streams[1]])
    )
  })

  test('loadPreset', async () => {
    expect(store.state.streams.length).toStrictEqual(0)

    // Click preset delete button
    await wrapper.find('.button--accent').trigger('click')
    expect(store.state.streams.length).toStrictEqual(preset.streams.length)
  })

  test('deletePreset', async () => {
    expect(store.state.streamPresets).toStrictEqual(cloneDeep([preset]))

    // Click preset delete button
    await wrapper.find('.input-container .button--tertiary').trigger('click')
    expect(store.state.streamPresets).toStrictEqual([])
  })

  test('newPresetStream', async () => {
    expect(store.state.streamPresets).toStrictEqual(cloneDeep([preset]))

    wrapper.vm.newPresetStream('twitch')
    expect(store.state.streamPresets[0].streams.length).toBe(
      cloneDeep(preset.streams).length + 1
    )
  })

  test('new YouTube live stream keeps its provider in the preset', async () => {
    wrapper.vm.newPresetStream(
      'https://www.youtube.com/live/dQw4w9WgXcQ'
    )

    expect(store.state.streamPresets[0].streams.slice(-1)[0]).toMatchObject({
      streamName: 'dQw4w9WgXcQ',
      provider: 'youtube'
    })
  })
})
