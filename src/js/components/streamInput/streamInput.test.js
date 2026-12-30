import { mount } from '@vue/test-utils'
import StreamInput from './StreamInput.vue'

describe('StreamInput', () => {
  test('emits the selected provider with the submitted input', async () => {
    const wrapper = mount(StreamInput)

    wrapper.vm.$refs.providerPicker.open = true

    await wrapper.vm.$nextTick()
    await wrapper.find('[aria-label="Select YouTube"]').trigger('click')
    await wrapper.find('input').setValue('dQw4w9WgXcQ')
    await wrapper.find('form').trigger('submit')

    expect(wrapper.emitted().submit[0]).toEqual([
      { value: 'dQw4w9WgXcQ', provider: 'youtube' }
    ])
  })

  test('updates its placeholder when the provider changes', async () => {
    const wrapper = mount(StreamInput)

    expect(wrapper.find('input').attributes('placeholder')).toBe(
      'Twitch channel or URL'
    )
    wrapper.vm.$refs.providerPicker.open = true
    await wrapper.vm.$nextTick()
    await wrapper.find('[aria-label="Select YouTube"]').trigger('click')
    expect(wrapper.find('input').attributes('placeholder')).toBe(
      'YouTube channel ID or live video URL / ID'
    )
  })
})
