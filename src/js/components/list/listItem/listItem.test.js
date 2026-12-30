import { mount } from '@vue/test-utils'
import ListItem from './ListItem.vue'

describe('ListItem', () => {
  test('handleActive', async () => {
    const wrapper = mount(ListItem, {
      props: {
        handleActive: false
      }
    })
    expect(wrapper.find('.handle').exists()).toBe(false)

    await wrapper.setProps({ handleActive: true })
    expect(wrapper.find('.handle').exists()).toBe(true)
  })

  test('Slots', async () => {
    const headerContent = '<p>Header</p>'
    const mainContent = '<p>Content</p>'
    const wrapper = mount(ListItem, {
      slots: {
        header: headerContent,
        content: mainContent
      }
    })
    const header = wrapper.find('.item-header')
    const content = wrapper.find('.item-content')

    expect(header.html()).toContain(headerContent)
    expect(content.html()).toContain(mainContent)
  })

  test('Hidden content slot', async () => {
    const headerContent = '<p>Header</p>'
    const wrapper = mount(ListItem, {
      slots: {
        header: headerContent
      }
    })
    const header = wrapper.find('.item-header')
    const content = wrapper.find('.item-content')

    expect(header.html()).toContain(headerContent)
    expect(content.exists()).toBe(false)
  })
})
