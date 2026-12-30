

import ListItem from './ListItem.vue'

export default {
  title: 'List Item'
}

export const Normal = () => ({
    components: { ListItem },
    template: `
    <list-item>
      <template #header>
        <p>Header</p>
      </template>
      <template #content>
        <p>Content</p>
      </template>
  </list-item>`
  })

export const WithHandle = () => ({
    components: { ListItem },
    template: `
    <list-item :handleActive="true">
      <template #header>
        <p>Header</p>
      </template>
      <template #content>
        <p>Content</p>
      </template>
  </list-item>`
  })

