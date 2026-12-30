

import MenuItem from './MenuItem.vue'

export default {
  title: 'Menu Item'
}

export const Normal = () => ({
  components: { MenuItem },
  template: `
  <menu-item
  :title="'Menu Item Title'"
  :closeTitle="'Close Title'"
>
  <template #actions>
    <div class="menu-item-row">
      <p>Actions Slot</p>
    </div>
  </template>

  <template #content>
    <div class="menu-item-row">
      <p>Content Slot</p>
    </div>
  </template>
</menu-item>`
})

