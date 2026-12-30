import MenuItem from './../../menu/menuItem/MenuItem.vue'
import IconButton from './../../inputs/buttons/iconButton/IconButton.vue'
import ItemList from './../../list/list/ItemList.vue'
import ListItem from './../../list/listItem/ListItem.vue'
import InputForm from './../../inputs/inputForm/InputForm.vue'
import ProviderLogo from './../../providerLogo/ProviderLogo.vue'

import Icons from './../../../icons'
import {
  generateID,
  createStreamObject,
  parseStreamInput
} from './../../../utilities'

export default {
  name: 'favorites-menu',
  components: {
    MenuItem,
    ItemList,
    ListItem,
    IconButton,
    InputForm,
    ProviderLogo
  },
  icons: Icons,
  data: function () {
    return {
      inputError: ''
    }
  },
  props: {
    streamFavorites: {
      default: [],
      type: Array,
      required: true
    }
  },
  computed: {
    favoritesAvailable: function () {
      return this.streamFavorites.length > 0
    },
    orderedFavorites: function () {
      return this.streamFavorites.slice().reverse()
    }
  },
  methods: {
    clearFavorites: function () {
      this.$store.commit('setFavorites', [])
    },
    loadFavorite: function (stream) {
      this.$store.commit(
        'addStream',
        createStreamObject(
          stream.streamName,
          generateID(),
          stream.provider,
          stream.streamType
        )
      )
    },
    favoriteChannel: function (streamName) {
      const parsedStream = parseStreamInput(streamName)
      if (!parsedStream) {
        this.inputError =
          'Enter a Twitch or Kick channel or URL, or a YouTube channel ID, video ID, or live video URL.'
        return
      }
      this.inputError = ''
      this.$store.commit(
        'addStreamToFavorites',
        createStreamObject(
          parsedStream.streamName,
          generateID(),
          parsedStream.provider === 'twitch' ? undefined : parsedStream.provider,
          parsedStream.streamType
        )
      )
    },
    unfavoriteChannel: function (stream) {
      this.$store.commit('removeStreamFromFavorites', stream)
    }
  }
}
