import ControlBar from './../../controlBar/ControlBar.vue'
import IconButton from './../../inputs/buttons/iconButton/IconButton.vue'
import ProviderLogo from './../../providerLogo/ProviderLogo.vue'
import Icons from './../../../icons'

export default {
  name: 'stream-item',
  components: {
    ControlBar,
    IconButton,
    ProviderLogo
  },
  props: {
    stream: {
      type: Object,
      required: true
    },
    numStreams: {
      type: Number,
      required: true
    },
    hover: {
      type: Boolean,
      required: true
    },
    isFirstStream: {
      type: Boolean,
      required: true
    },
    favorites: {
      type: Array,
      required: true,
      default: []
    },
    smallInterface: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  icons: Icons,
  data: function () {
    return {
      playerEmbed: {},
      player: {},
      displayControls: false,
      playerRefreshKey: 0,
      // True while the pointer is over this stream (including over its player iframe).
      pointerInside: false,
      // True for a few seconds after the pointer last moved over this stream.
      componentHover: false
    }
  },
  computed: {
    streamProvider: function () {
      return this.stream.provider || 'twitch'
    },
    streamLabel: function () {
      const providerLabels = { youtube: 'YouTube Live', kick: 'Kick' }
      const providerLabel = providerLabels[this.streamProvider] || 'Twitch'
      return `${providerLabel}: ${this.stream.streamName}`
    },
    streamUrl: function () {
      if (this.streamProvider === 'kick') {
        return `https://kick.com/${this.stream.streamName}`
      }
      if (this.streamProvider === 'youtube') {
        return this.stream.streamType === 'channel'
          ? `https://www.youtube.com/channel/${this.stream.streamName}/live`
          : `https://www.youtube.com/watch?v=${this.stream.streamName}`
      }
      return `https://www.twitch.tv/${this.stream.streamName}`
    },
    youtubeEmbedUrl: function () {
      const mute = this.isFirstStream ? 0 : 1
      if (this.stream.streamType === 'channel') {
        return `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(
          this.stream.streamName
        )}&autoplay=0&mute=${mute}`
      }
      return `https://www.youtube.com/embed/${this.stream.streamName}?autoplay=0&mute=${mute}`
    },
    kickEmbedUrl: function () {
      // Kick's embed is a plain iframe with no JS API, so muting is set via the URL.
      const muted = this.isFirstStream ? 'false' : 'true'
      return `https://player.kick.com/${encodeURIComponent(
        this.stream.streamName
      )}?autoplay=false&muted=${muted}`
    },
    iframeEmbedUrl: function () {
      return this.streamProvider === 'kick'
        ? this.kickEmbedUrl
        : this.youtubeEmbedUrl
    },
    favorited: function () {
      return !!this.favorites.filter(favorite => {
        return (
          favorite.streamName.toLowerCase() ===
            this.stream.streamName.toLowerCase() &&
          (favorite.provider || 'twitch') === this.streamProvider
        )
      }).length
    }
  },
  methods: {
    remove: function () {
      this.$store.commit('removeStream', this.stream)
    },
    refresh: function () {
      if (this.streamProvider !== 'twitch') {
        this.playerRefreshKey += 1
        return
      }
      const streamPlayer = document.querySelector(
        `#${this.stream.embedPlayerID}`
      )
      streamPlayer.innerHTML = ''
      this.displayStream()
    },
    displayStream: function () {
      if (this.streamProvider !== 'twitch') {
        this.displayControls = true
        return
      }
      try {
        this.displayControls = true

        const options = {
          channel: this.stream.streamName,
          layout: 'video',
          autoplay: false
        }

        // eslint-disable-next-line 
        const playerEmbed = new Twitch.Embed(this.stream.embedPlayerID, options)
        // eslint-disable-next-line 
        playerEmbed.addEventListener(Twitch.Embed.VIDEO_READY, () => {
          const player = playerEmbed.getPlayer()
          player.play()
          if (!this.isFirstStream) {
            player.setMuted(true)
          } else {
            player.setMuted(false)
          }
        })
      } catch (error) {
        console.error('Twitch API script is not loaded')
      }
    },
    // Any movement over the stream (the outer element receives events the iframe does not)
    // counts as recent movement for 3 seconds.
    checkMovement: function () {
      this.componentHover = true
      clearTimeout(this.movementTimer)
      this.movementTimer = setTimeout(() => {
        this.componentHover = false
      }, 3000)
    },
    pointerEnter: function () {
      this.pointerInside = true
      this.checkMovement()
    },
    pointerLeave: function () {
      this.pointerInside = false
      this.componentHover = false
      clearTimeout(this.movementTimer)
    },
    favoriteChannel: function () {
      if (this.favorited) {
        this.$store.commit('removeStreamFromFavorites', this.stream)
      } else {
        this.$store.commit('addStreamToFavorites', this.stream)
      }
    }
  },
  mounted: function () {
    this.displayStream()
  },
  beforeDestroy: function () {
    clearTimeout(this.movementTimer)
  }
}
