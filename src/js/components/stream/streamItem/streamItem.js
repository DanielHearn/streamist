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
      componentHover: false,
      componentHoverTracker: 0
    }
  },
  computed: {
    streamProvider: function () {
      return this.stream.provider || 'twitch'
    },
    streamLabel: function () {
      const providerLabel =
        this.streamProvider === 'youtube' ? 'YouTube Live' : 'Twitch'
      return `${providerLabel}: ${this.stream.streamName}`
    },
    streamUrl: function () {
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
      if (this.streamProvider === 'youtube') {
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
      if (this.streamProvider === 'youtube') {
        this.displayControls = true
        return
      }
      try {
        this.displayControls = true
        const playerElement = document.querySelector(
          `.stream--${this.stream.embedPlayerID}`
        )
        if (playerElement) {
          playerElement.addEventListener('mousemove', this.checkMovement, false)
        }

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
    checkMovement: function () {
      this.componentHover = true
      this.componentHoverTracker += 1

      setTimeout(() => {
        this.componentHoverTracker -= 1
        if (this.componentHoverTracker === 0) {
          this.componentHover = false
        }
      }, 3000)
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
  }
}
