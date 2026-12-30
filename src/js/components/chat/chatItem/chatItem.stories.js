
import { streams } from './../../../mockData'

import ChatItem from './ChatItem.vue'

const chat = {
  streamName: 'twitch',
  index: 0
}

export default {
  title: 'Chat Item'
}

export const Normal = () => ({
  components: { ChatItem },
  data () {
    return {
      streams: streams,
      chat: chat
    }
  },
  template: `
    <chat-item
    :streams="streams"
    :chat="chat"
    :remove-available="false"
  ></chat-item>`
})

