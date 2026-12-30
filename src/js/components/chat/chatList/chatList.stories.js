
import { streams } from './../../../mockData'

import Chats from './ChatList.vue'

export default {
  title: 'Chat List'
}

export const Normal = () => ({
  components: { Chats },
  data () {
    return {
      streams: streams
    }
  },
  template: `
    <chats
    :streams="streams"
  ></chats>`
})

