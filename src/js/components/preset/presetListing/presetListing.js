import draggable from 'vuedraggable'
import InputForm from './../../inputs/inputForm/InputForm.vue'
import ProviderLogo from './../../providerLogo/ProviderLogo.vue'
import IconButton from './../../inputs/buttons/iconButton/IconButton.vue'
import ListItem from './../../list/listItem/ListItem.vue'
import ItemList from './../../list/list/ItemList.vue'

import Icons from './../../../icons'
import {
  createStreamObject,
  generateID,
  parseStreamInput
} from './../../../utilities'

export default {
  name: 'preset-listing',
  components: {
    draggable,
    InputForm,
    ProviderLogo,
    IconButton,
    ListItem,
    ItemList
  },
  props: {
    preset: {
      type: Object,
      required: true
    },
    editMode: {
      type: Boolean,
      default: false,
      required: true
    },
    smallInterface: {
      type: Boolean,
      default: false,
      required: false
    }
  },
  data: function () {
    return {
      orderedStreams: this.preset.streams,
      presetName: this.preset.name,
      drag: false,
      inputError: ''
    }
  },
  computed: {
    emptyPresetName: function () {
      return this.presetName.length === 0
    }
  },
  icons: Icons,
  watch: {
    presetName: function () {
      const updatedPreset = this.preset
      updatedPreset.name = this.presetName
      this.$store.commit('updatePreset', updatedPreset)
    },
    'preset.streams': function () {
      this.orderedStreams = this.preset.streams
    },
    orderedStreams: function () {
      const updatedPreset = this.preset
      updatedPreset.streams = this.orderedStreams
      this.$store.commit('updatePreset', updatedPreset)
    }
  },
  methods: {
    nameChange: function (newName) {
      this.presetName = newName
    },
    deleteStreamFromPreset: function (index) {
      const updatedPreset = this.preset
      updatedPreset.streams.splice(index, 1)
      this.$store.commit('updatePreset', updatedPreset)
    },
    loadPreset: function () {
      const streams = this.preset.streams
      this.$store.commit('setStreams', [])
      if (streams && streams.length) {
        for (let i = 0; i < streams.length; i++) {
          this.$store.commit('addStream', streams[i])
        }
      }
    },
    deletePreset: function () {
      this.$store.commit('removePresetFromPresets', this.preset)
    },
    toggleEditMode: function () {
      this.$emit('edit-preset', this.preset.id)
    },
    newPresetStream: function (newPresetStreamName) {
      const parsedStream = parseStreamInput(newPresetStreamName)
      if (!parsedStream) {
        this.inputError =
          'Enter a Twitch channel or URL, or a YouTube channel ID, video ID, or live video URL.'
        return false
      }
      this.inputError = ''
      const updatedPreset = this.preset
      updatedPreset.streams = updatedPreset.streams.concat([
        createStreamObject(
          parsedStream.streamName,
          generateID(),
          parsedStream.provider === 'twitch' ? undefined : parsedStream.provider,
          parsedStream.streamType
        )
      ])
      this.$store.commit('updatePreset', updatedPreset)
    }
  }
}
