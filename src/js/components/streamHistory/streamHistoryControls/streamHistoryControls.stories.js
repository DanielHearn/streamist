

import { history } from '../../../mockData/mockData'

import StreamHistoryControls from './StreamHistoryControls.vue'

export default {
  title: 'Stream History Controls'
}

export const Normal = () => ({
  components: { StreamHistoryControls },
  data () {
    return {
      streamHistory: history
    }
  },
  template: ` 
    <stream-history-controls
    :stream-history="streamHistory"
  />`
})

