import { mount } from '@vue/test-utils'
import InputForm from './InputForm.vue'
import Icons from './../../../icons'

describe('InputForm', () => {
  const placeholder = 'placeholder text'
  const buttonText = 'button text'
  const wrapper = mount(InputForm, {
    props: {
      placeholder: placeholder,
      buttonText: buttonText,
      buttonIconName: '',
      warning: false
    }
  })
  const input = wrapper.find('input')

  test('Submit emit', async () => {
    wrapper.vm.inputValue = 'this is some text'
    await wrapper.vm.$nextTick()
    wrapper.vm.submit()

    expect(wrapper.emitted().submit[0]).toStrictEqual(['this is some text'])
  })

  test('placeholder', async () => {
    await wrapper.setProps({ warning: true })

    expect(input.attributes('placeholder')).toBe(placeholder)
  })

  test('warning', async () => {
    await wrapper.setProps({ warning: true })

    expect(input.attributes('class')).toContain('input--warning')
  })

  test('buttonText', async () => {
    const textButton = wrapper.find('button')
    expect(textButton.text()).toBe(buttonText)
  })

  test('buttonIconName', async () => {
    await wrapper.setProps({
      buttonIconName: 'play',
      buttonText: '',
      buttonTitle: 'Watch stream'
    })
    const iconButton = wrapper.find('button')

    expect(iconButton.attributes('class')).toContain('button--icon')
    expect(iconButton.text()).toBe(Icons.play)
    expect(iconButton.attributes('aria-label')).toBe('Watch stream')
  })
})
