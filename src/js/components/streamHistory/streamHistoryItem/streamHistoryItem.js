import { formatDistanceStrict } from 'date-fns'
import IconButton from './../../inputs/buttons/iconButton/IconButton.vue'
import ListItem from './../../list/listItem/ListItem.vue'
import ProviderLogo from './../../providerLogo/ProviderLogo.vue'

import Icons from './../../../icons'

export default {
  name: 'stream-history-item',
  components: {
    ListItem,
    IconButton,
    ProviderLogo
  },
  props: {
    history: {
      type: Object,
      required: true
    },
    currentDate: {
      type: Date,
      required: true
    },
    smallInterface: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  icons: Icons,
  computed: {
    timeAdded: function () {
      // Show time since add e.g '1 minute ago'
      const relativeDate = formatDistanceStrict(
        new Date(this.history.dateAdded),
        this.currentDate
      )
      return `${relativeDate} ago`
    }
  },
  methods: {
    loadSelectedHistory: function () {
      this.$store.commit('addStreamFromName', this.history)
    }
  }
}
