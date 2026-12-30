import { mount } from '@vue/test-utils'
import Streamlist from './StreamList.vue'
import { streams, options, favorites } from '../../../mockData/mockData'

describe('Streamlist', () => {
  const wrapper = mount(Streamlist, {
    props: {
      streams: streams,
      options: options,
      favorites: favorites,
      appHover: false
    },
    global: { mocks: { $store: { commit: jest.fn() } } }
  })

  const streamsElts = wrapper.findAll('.stream')

  test('streams', async () => {
    expect(streamsElts.length).toBe(streams.length)
  })

  test('layoutClass', async () => {
    expect(wrapper.vm.layoutClass).toBe(
      `streams--layout-${options.currentLayout.id}`
    )
  })

  test('streamLengthClass', async () => {
    expect(wrapper.vm.streamLengthClass).toBe(`streams--${streams.length}`)
  })

  test('placeholder slot', async () => {
    expect(wrapper.find('.placeholder').exists()).toBe(false)

    await wrapper.setProps({ streams: [] })
    expect(wrapper.find('.placeholder').exists()).toBe(true)
  })
})
