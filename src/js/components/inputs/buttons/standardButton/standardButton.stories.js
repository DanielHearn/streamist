

import StandardButton from './StandardButton.vue'

export default {
  title: 'Standard Button'
}

export const Normal = () => ({
    components: { StandardButton },
    template: `
      <standard-button
        title="Button"
      >Button</standard-button>`
  })

export const WithButtonClasses = () => ({
    components: { StandardButton },
    template: `
      <standard-button
        :buttonClasses="'button--fill button--accent'"
        title="Button"
      >Button</standard-button>`
  })

export const Disabled = () => ({
    components: { StandardButton },
    template: `
      <standard-button
        :disabled="true"
        title="Button"
      >Button</standard-button>`
  })

