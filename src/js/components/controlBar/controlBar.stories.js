

import ControlBar from './ControlBar.vue'
import IconButton from './../inputs/buttons/iconButton/IconButton.vue'

import Icons from './../../icons'

export default {
  title: 'Control Bar'
}

export const NoContent = () => ({
    components: { ControlBar, IconButton },
    template: ` 
    <control-bar>
    </control-bar>`
  })

export const WithContent = () => ({
    components: { ControlBar, IconButton },
    data () {
      return {
        icons: Icons
      }
    },
    template: ` 
    <control-bar>
      <a>Text</a>
      <icon-button
        :iconName="icons.favorite"
      />
      <icon-button
        :iconName="icons.refresh"
      />
      <icon-button
        :iconName="icons.remove"
      />
    </control-bar>`
  })

