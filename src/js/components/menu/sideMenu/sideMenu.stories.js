

import sideMenu from './SideMenu.vue'
import Icons from './../../../icons'

export default {
  title: 'Side Menu'
}

export const Normal = () => ({
  components: { sideMenu },
  data () {
    return {
      menuItems: [
        {
          itemName: 'Layouts',
          iconName: Icons.layouts
        },
        {
          itemName: 'Favorites',
          iconName: Icons.favorite
        },
        {
          itemName: 'Presets',
          iconName: Icons.presets
        }
      ]
    }
  },
  template: `
  <side-menu
    :menuItems="menuItems"
  >
    <template v-slot="{ currentMenu, closeMenu }">
      <div style="color: white;">
        <p v-if="currentMenu === 'Layouts'">Layouts</p>
        <p v-if="currentMenu === 'Favorites'">Favorites</p>
        <p v-if="currentMenu === 'Presets'">Presets</p>
      </div>
    </template>
  </side-menu>`
})

