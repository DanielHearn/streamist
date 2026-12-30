import ListItem from './../../list/listItem/ListItem.vue'
import IconButton from './../../inputs/buttons/iconButton/IconButton.vue'

import Icons from './../../../icons'

export default {
  name: 'layout-demo',
  components: {
    ListItem,
    IconButton
  },
  icons: Icons,
  props: {
    streams: {
      type: Array,
      required: true
    },
    layout: {
      type: Object,
      required: true
    },
    smallInterface: {
      type: Boolean,
      default: false,
      required: false
    },
    active: {
      type: Boolean,
      default: false,
      required: false
    }
  },
  methods: {
    onKeydown: function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        this.$emit('change-layout', this.layout)
      }
    }
  },
  computed: {
    layoutClass: function () {
      return `layout-demo--layout-${this.layout.id}`
    },
    streamLengthClass: function () {
      return `streams--${this.streams.length}`
    }
  }
}
