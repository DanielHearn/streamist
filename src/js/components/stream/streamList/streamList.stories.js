

import { streams, options, favorites } from '../../../mockData/mockData'

import StreamList from './StreamList.vue'

export default {
  title: 'Stream List'
}

export const Normal = () => ({
  components: { StreamList },
  data () {
    return {
      streams,
      options,
      favorites
    }
  },
  template: ` 
    <stream-list
    :streams="streams"
    :options="options"
    :favorites="favorites"
    :appHover="false"
  >
    <template #placeholder>
      <section>
        <p>Placeholder</p>
      </section>
    </template>
  </stream-list>`
})

