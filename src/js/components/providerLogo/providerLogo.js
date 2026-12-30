import twitchLogo from './../../../img/twitch.svg'
import youtubeLogo from './../../../img/youtube.svg'
import kickLogo from './../../../img/kick.svg'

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
      if (this.provider === 'youtube') return 'YouTube'
      if (this.provider === 'kick') return 'Kick'
      return 'Twitch'
    },
    logoSource: function () {
      if (this.provider === 'youtube') return youtubeLogo
      if (this.provider === 'kick') return kickLogo
      return twitchLogo
    }
  }
}
