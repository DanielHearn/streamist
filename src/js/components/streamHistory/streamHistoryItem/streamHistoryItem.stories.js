

import { history } from '../../../mockData/mockData'

import StreamHistoryItem from './StreamHistoryItem.vue'

export default {
  title: 'Stream History Item'
}

export const Normal = () => ({
  components: { StreamHistoryItem },
  data () {
    return {
      currentDate: new Date(),
      history: history[0]
    }
  },
  template: ` 
    <stream-history-item
    :history="history"
    :current-date="currentDate"
  ></stream-history-item>`
})

