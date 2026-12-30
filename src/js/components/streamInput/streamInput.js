import InputForm from './../inputs/inputForm/InputForm.vue'
import ProviderLogo from './../providerLogo/ProviderLogo.vue'

export default {
  name: 'stream-input',
  // Declared so a parent's @submit listener only receives the emitted value, not the DOM submit event.
  emits: ['submit'],
  components: {
    InputForm,
    ProviderLogo
  },
  props: {
    warning: {
      type: Boolean,
      default: false
    },
    buttonTitle: {
      type: String,
      default: 'Add stream'
    }
  },
  data: function () {
    return {
      provider: 'twitch'
    }
  },
  computed: {
    providerLabel: function () {
      if (this.provider === 'youtube') return 'YouTube'
      if (this.provider === 'kick') return 'Kick'
      return 'Twitch'
    },
    placeholder: function () {
      if (this.provider === 'youtube') return 'YouTube channel ID or live video URL / ID'
      if (this.provider === 'kick') return 'Kick channel or URL'
      return 'Twitch channel or URL'
    }
  },
  methods: {
    selectProvider: function (provider) {
      this.provider = provider
      this.$refs.providerPicker.open = false
    },
    submit: function (value) {
      this.$emit('submit', { value: value, provider: this.provider })
    }
  }
}
