

import { streams, favorites } from '../../../mockData'

import StreamItem from './StreamItem.vue'

const stream = streams[0]

export default {
  title: 'Stream Item'
}

export const Normal = () => ({
    components: { StreamItem },
    data () {
      return {
        stream,
        favorites
      }
    },
    template: ` 
  <stream-item
  class="draggable"
  :stream="stream"
  :favorites="favorites"
  :numStreams="1"
  :isFirstStream="true"
  :hover="false"
/>`
  })

export const ControlsActive = () => ({
    components: { StreamItem },
    data () {
      return {
        stream,
        favorites
      }
    },
    template: ` 
  <stream-item
  class="draggable"
  :stream="stream"
  :favorites="favorites"
  :numStreams="1"
  :isFirstStream="true"
  :hover="true"
/>`
  })

