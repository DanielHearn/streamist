import { mount } from '@vue/test-utils'
import IconButton from './IconButton.vue'
import Icon from './../../../../icons'

describe('IconButton', () => {
  test('Slots', async () => {
    const content = '<p>Main Content</p>'
    const wrapper = mount(IconButton, {
      slots: {
        default: content
      }
    })

    expect(wrapper.html()).toContain(content)
  })

  test('disabled', async () => {
    const wrapper = mount(IconButton)

    expect(wrapper.attributes('disabled')).toBe(undefined)
    await wrapper.setProps({ disabled: true })

    expect(wrapper.attributes('disabled')).toBe('')
  })

  test('buttonClasses', async () => {
    const wrapper = mount(IconButton)

    expect(wrapper.attributes('class')).toContain('button--accent')
    await wrapper.setProps({ buttonClasses: 'button--different' })

    expect(wrapper.attributes('class')).toContain('button--different')
  })

  test('iconName', async () => {
    const wrapper = mount(IconButton)

    expect(wrapper.find('i').text()).toBe('mouse')
    await wrapper.setProps({ iconName: Icon.play })

    expect(wrapper.find('i').text()).toBe(Icon.play)
  })

  test('iconClasses', async () => {
    const wrapper = mount(IconButton)

    expect(wrapper.find('i').attributes('class')).toBe('material-icons')
    await wrapper.setProps({ iconClasses: 'icon-class' })

    expect(wrapper.find('i').attributes('class')).toBe(
      'material-icons icon-class'
    )
  })

  test('hasWarningColor', async () => {
    const wrapper = mount(IconButton)

    expect(wrapper.vm.warningClass).toBe('')
    await wrapper.setProps({ hasWarningColor: true })

    expect(wrapper.vm.warningClass).toBe('button--warning')
  })

  test('warningClass', async () => {
    const wrapper = mount(IconButton)

    expect(wrapper.attributes('class')).not.toContain('button--warningt')
    await wrapper.setProps({ hasWarningColor: true })

    expect(wrapper.attributes('class')).toContain('button--warning')
  })
})
