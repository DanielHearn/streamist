

import InputForm from './InputForm.vue'

export default {
  title: 'Input Form'
}

export const Normal = () => ({
    components: { InputForm },
    template: `
    <input-form
    :placeholder="'Type here'"
    :buttonText="'Button'"
    :buttonIconName="'play'"
  ></input-form>`
  })

export const Warning = () => ({
    components: { InputForm },
    template: `
    <input-form
    :placeholder="'Type here'"
    :buttonText="'Button'"
    :buttonIconName="'play'"
    :warning="true"
  ></input-form>`
  })

