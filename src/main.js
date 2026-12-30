import { createApp } from 'vue'
import { createStore } from 'vuex'
import StreamistApp from './js/components/streamist/StreamistApp.vue'
import './scss/main.scss'

import { storeConfig } from './js/store/store.js'

const store = createStore(storeConfig)

createApp(StreamistApp).use(store).mount('#streamist')
