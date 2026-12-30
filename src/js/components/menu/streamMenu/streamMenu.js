import draggable from 'vuedraggable'
import MenuItem from './../../menu/menuItem/MenuItem.vue'
import ProviderLogo from './../../providerLogo/ProviderLogo.vue'
import IconButton from './../../inputs/buttons/iconButton/IconButton.vue'
import StreamInput from './../../streamInput/StreamInput.vue'
import ItemList from './../../list/list/ItemList.vue'
import ListItem from './../../list/listItem/ListItem.vue'

import Icons from '../../../icons/icons'
import {
  generateID,
  createStreamObject,
  parseStreamInput
} from '../../../utilities/utilities'

export default {
  name: 'stream-menu',
  components: {
    MenuItem,
    ItemList,
    ListItem,
    IconButton,
    ProviderLogo,
    StreamInput,
    draggable
  },
  icons: Icons,
  props: {
    streams: {
      default: () => [],
      type: Array,
      required: true
    },
    favorites: {
      default: () => [],
      type: Array,
      required: true
    },
    smallInterface: {
      default: false,
      type: Boolean,
      required: false
    }
  },
  data: function () {
    return {
      orderedStreams: this.streams.slice(),
      drag: false,
      inputError: ''
    }
  },
  computed: {
    favorited: function () {
      const favoritedStreams = {}
      this.favorites.forEach(favorite => {
        if (favorite.streamName) {
          favoritedStreams[`${favorite.provider || 'twitch'}:${favorite.streamName}`] = true
        }
      })
      return favoritedStreams
    }
  },
  watch: {
    orderedStreams: function () {
      this.$store.commit('setStreams', this.orderedStreams)
    },
    streams: {
      // deep: the store mutates the streams array in place (push), which Vue 3 only reports to deep watchers
      deep: true,
      handler: function () {
        if (this.orderedStreams !== this.streams) {
          this.orderedStreams = this.streams
        }
      }
    }
  },
  methods: {
    addStream: function (streamInput) {
      const parsedStream = parseStreamInput(
        streamInput.value,
        streamInput.provider
      )
      if (!parsedStream) {
        this.inputError =
          'Enter a Twitch or Kick channel or URL, or a YouTube channel ID, video ID, or live video URL.'
        return
      }
      this.inputError = ''
      const streamObj = createStreamObject(
        parsedStream.streamName,
        generateID(),
        parsedStream.provider === 'twitch' ? undefined : parsedStream.provider,
        parsedStream.streamType
      )
      this.$store.commit('addStream', streamObj)
      this.$store.commit('addStreamToHistory', streamObj)
    },
    isFavorited: function (stream) {
      return !!this.favorited[`${stream.provider || 'twitch'}:${stream.streamName}`]
    },
    removeStream: function (stream) {
      this.$store.commit('removeStream', stream)
    },
    favoriteStream: function (stream) {
      this.$store.commit('addStreamToFavorites', stream)
    },
    unfavoriteStream: function (stream) {
      this.$store.commit('removeStreamFromFavorites', stream)
    }
  }
}
