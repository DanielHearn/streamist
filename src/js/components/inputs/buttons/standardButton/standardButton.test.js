import { mount } from '@vue/test-utils'
import StandardButton from './StandardButton.vue'

describe('StandardButton', () => {
  test('Slots', async () => {
    const content = '<p>Main Content</p>'
    const wrapper = mount(StandardButton, {
      slots: {
        default: content
      }
    })

    expect(wrapper.html()).toContain(content)
  })

  test('disabled', async () => {
    const wrapper = mount(StandardButton)

    expect(wrapper.attributes('disabled')).toBe(undefined)
    await wrapper.setProps({ disabled: true })

    expect(wrapper.attributes('disabled')).toBe('')
  })

  test('buttonClasses', async () => {
    const wrapper = mount(StandardButton)

    expect(wrapper.attributes('class')).toBe('button--accent')
    await wrapper.setProps({ buttonClasses: 'button--different' })

    expect(wrapper.attributes('class')).toBe('button--different')
  })
})
