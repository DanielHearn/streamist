import InputForm from './../inputs/inputForm/InputForm.vue'
import ProviderLogo from './../providerLogo/ProviderLogo.vue'

export default {
  name: 'stream-input',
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
      return this.provider === 'youtube' ? 'YouTube' : 'Twitch'
    },
    placeholder: function () {
      return this.provider === 'youtube'
        ? 'YouTube channel ID or live video URL / ID'
        : 'Twitch channel or URL'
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
