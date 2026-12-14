import twitchLogo from './../../../img/twitch.svg'
import youtubeLogo from './../../../img/youtube.svg'

export default {
  name: 'provider-logo',
  props: {
    provider: {
      type: String,
      default: 'twitch'
    }
  },
  computed: {
    serviceName: function () {
      return this.provider === 'youtube' ? 'YouTube' : 'Twitch'
    },
    logoSource: function () {
      return this.provider === 'youtube' ? youtubeLogo : twitchLogo
    }
  }
}
