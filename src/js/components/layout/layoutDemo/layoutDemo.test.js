import { mount } from '@vue/test-utils'
import LayoutDemo from './LayoutDemo.vue'
import { streams, options } from './../../../mockData'
import { config } from './../../../config'

let wrapper
beforeEach(() => {
  wrapper = mount(LayoutDemo, {
    props: {
      streams: streams,
      layout: options.currentLayout
    }
  })
})

afterEach(() => {
  wrapper.unmount()
})

describe('LayoutDemo', () => {
  test('streams', async () => {
    // Check that 5 example streams are shown in the demo
    const exampleStreams = wrapper.findAll('.layout-demo-stream')
    expect(exampleStreams.length).toBe(5)
    for (let i = 0; i < exampleStreams.length; i++) {
      const element = exampleStreams[i]
      expect(element.text()).toBe(`${i + 1}`)
    }

    const moreStreams = streams.concat(streams)
    await wrapper.setProps({ streams: moreStreams })

    const realStreams = wrapper.findAll('.layout-demo-stream')
    expect(realStreams.length).toBe(moreStreams.length)
    for (let i = 0; i < realStreams.length; i++) {
      const element = realStreams[i]
      expect(element.text()).toBe(`${i + 1}`)
    }
  })

  test('streamLengthClass', async () => {
    expect(wrapper.find('.streams--5').exists()).toBe(true)

    const moreStreams = streams.concat(streams)
    await wrapper.setProps({ streams: moreStreams })

    expect(wrapper.find(`.streams--${moreStreams.length}`).exists()).toBe(true)
  })

  test('layoutClass', async () => {
    expect(wrapper.vm.layoutClass).toBe(
      `layout-demo--layout-${wrapper.vm.layout.id}`
    )

    await wrapper.setProps({ layout: { id: 'test', name: 'Test' } })

    expect(wrapper.vm.layoutClass).toBe('layout-demo--layout-test')
  })

  test('includes additional layout choices', async () => {
    const layoutIds = config.availableLayouts.map(layout => layout.id)
    expect(layoutIds).toEqual(
      expect.arrayContaining(['spotlight', 'split', 'stacked'])
    )
  })

  test('layout', async () => {
    expect(wrapper.find('.layout-option-header p').text()).toBe(wrapper.vm.layout.name)

    await wrapper.setProps({ layout: { id: 'test', name: 'Test' } })

    expect(wrapper.vm.layoutClass).toBe('layout-demo--layout-test')
  })

  test('marks the active layout', async () => {
    expect(wrapper.find('.layout-option-badge').exists()).toBe(false)

    await wrapper.setProps({ active: true })

    expect(wrapper.find('.layout-option-badge').exists()).toBe(true)
  })

  test('change-layout', async () => {
    await wrapper.trigger('click')

    expect(wrapper.emitted()['change-layout'][0]).toStrictEqual([
      wrapper.vm.layout
    ])
  })
})
