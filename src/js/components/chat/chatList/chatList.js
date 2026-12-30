import ChatItem from './../../chat/chatItem/ChatItem.vue'
import StandardButton from './../../inputs/buttons/standardButton/StandardButton.vue'

export default {
  name: 'chats',
  components: {
    ChatItem,
    StandardButton
  },
  props: {
    streams: {
      default: () => [],
      type: Array,
      required: true
    },
    chatsVisible: {
      default: true,
      type: Boolean,
      required: false
    },
    // Channels to open chats for when first shown, e.g. from a shared link
    initialChannels: {
      default: () => [],
      type: Array,
      required: false
    }
  },
  emits: ['channels-change'],
  data: function () {
    return {
      chats: []
    }
  },
  computed: {
    maxChats: function () {
      return this.streams.length === this.chats.length
    },
    removeAvailable: function () {
      return this.chats.length > 1
    },
    filteredStreams: function () {
      const streamNames = []
      // Remove duplicate streams
      return this.streams.filter(stream => {
        if (!streamNames.includes(stream.streamName)) {
          streamNames.push(stream.streamName)
          return stream
        }
      })
    }
  },
  watch: {
    chats: {
      deep: true,
      handler: function () {
        this.$emit('channels-change', this.chats.map(chat => chat.streamName))
      }
    },
    streams: {
      // deep: streams are added to the store's array in place
      deep: true,
      handler: function () {
        this.addInitialChat()
      }
    }
  },
  methods: {
    removeChat: function (removedChat) {
      this.chats = this.chats.filter(chat => chat.index !== removedChat.index)
    },
    loadChat: function (currentChat, newChatName) {
      const chatIndex = this.chats.indexOf(currentChat)
      this.chats.splice(chatIndex, 1, this.createChatObject(newChatName))
    },
    addChat: function () {
      if (this.chats.length < this.streams.length) {
        this.chats = this.chats.concat([this.getNewChatName()])
      }
    },
    getNewChatName: function () {
      if (this.streams.length > 1 && this.chats.length > 0) {
        return this.createChatObject(
          this.streams[this.streams.length - 1].streamName
        )
      } else {
        return this.createChatObject(this.streams[0].streamName)
      }
    },
    createChatObject: function (streamName) {
      return {
        streamName: streamName,
        index: this.chats.length
      }
    },
    addInitialChat: function () {
      if (this.streams.length > 0 && this.chats.length === 0) {
        this.addChat()
      }
    }
  },
  mounted: function () {
    // Only open chats for channels that are among the streams
    const channels = [...new Set(this.initialChannels)]
    this.chats = channels
      .map(channel => this.filteredStreams.find(
        stream => stream.streamName.toLowerCase() === channel.toLowerCase()
      ))
      .filter(Boolean)
      .map((stream, index) => ({ streamName: stream.streamName, index }))
    this.addInitialChat()
  }
}
