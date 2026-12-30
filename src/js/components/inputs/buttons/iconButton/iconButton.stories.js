

import IconButton from './IconButton.vue'
import Icons from './../../../../icons'

export default {
  title: 'Icon Button'
}

export const Normal = () => ({
    components: { IconButton },
    template: `
      <icon-button :iconName="'${Icons.edit}'"/>`
  })

export const DefaultIcon = () => ({
    components: { IconButton },
    template: `
      <icon-button/>`
  })

export const Disabled = () => ({
    components: { IconButton },
    template: `
      <icon-button :disabled="true"/>`
  })

