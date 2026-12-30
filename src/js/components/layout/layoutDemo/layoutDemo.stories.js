

import { streams } from './../../../mockData'
import { config } from './../../../config'

import LayoutDemo from './LayoutDemo.vue'

export default {
  title: 'Layout Demo'
}

export const Normal = () => ({
  components: { LayoutDemo },
  data () {
    return {
      layouts: config.availableLayouts,
      streams
    }
  },
  template: ` 
    <layout-demo
    :layout="layouts[0]"
    :streams="streams"
  />`
})

