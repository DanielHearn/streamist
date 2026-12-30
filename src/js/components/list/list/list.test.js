import { mount } from '@vue/test-utils'
import ItemList from './ItemList.vue'

describe('List', () => {
  test('Default layout', async () => {
    const wrapper = mount(ItemList)
    expect(wrapper.attributes('class')).toContain('list--layout-column')
  })

  test('layoutClass', async () => {
    const wrapper = mount(ItemList, {
      props: {
        layout: 'row'
      }
    })
    expect(wrapper.attributes('class')).toContain('list--layout-row')
  })

  test('Slots', async () => {
    const content = '<p>Content</p>'
    const wrapper = mount(ItemList, {
      slots: {
        default: content
      }
    })
    expect(wrapper.html()).toContain(content)
  })
})
