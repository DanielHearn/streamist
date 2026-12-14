import { mount, createLocalVue } from '@vue/test-utils'
import Vuex from 'vuex'
import StreamHistoryItem from './StreamHistoryItem.vue'
import { storeConfig } from '../../../store/store'
import { history } from '../../../mockData'
import {cloneDeep} from 'lodash'

let wrapper
let store
const localVue = createLocalVue()
localVue.use(Vuex)
const historyItem = {
  ...history[0],
  dateAdded: new Date().toISOString()
}

describe('StreamHistoryItem', () => {
  beforeEach(() => {
    store = new Vuex.Store(cloneDeep(storeConfig))
    wrapper = mount(StreamHistoryItem, {
      propsData: {
        history: cloneDeep(historyItem),
        currentDate: new Date(
          'Sat Jun 05 2010 00:00:00 GMT+0100 (British Summer Time)'
        ),
        smallInterface: false
      },
      store,
      localVue
    })
    store.commit('setHistory', cloneDeep([historyItem]))
    store.commit('setStreams', cloneDeep([]))
  })
  
  afterEach(() => {
    wrapper.destroy()
  })
  

  test.only('history', () => {
    expect(wrapper.find('.column p').text()).toBe(historyItem.streamName)
    expect(wrapper.vm.timeAdded).toMatch(/ ago$/)
  })
  
  test('currentDate', () => {
    expect(isValid(wrapper.vm.currentDate)).toBe(true)
    expect(wrapper.vm.currentDate.toISOString()).toBe(
      '2010-06-04T23:00:00.000Z'
    )
  })

  test('timeAdded', () => {
    const timeDifference = formatDistance(
      parseISO(historyItem.dateAdded),
      wrapper.vm.currentDate
    )

    expect(wrapper.vm.timeAdded).toBe(`${timeDifference} ago`)
    expect(wrapper.find('.sub-text').text()).toBe(
      `Watched: ${timeDifference} ago`
    )
  })

  test('smallInterface', () => {
    expect(wrapper.find('.button--icon').exists()).toBe(false)
    expect(wrapper.find('.button--text').exists()).toBe(true)
    wrapper.setProps({ smallInterface: true })

    expect(wrapper.find('.button--icon').exists()).toBe(true)
    expect(wrapper.find('.button--text').exists()).toBe(false)
  })

  test('loadSelectedHistory', () => {
    expect(store.state.streamHistory).toStrictEqual([historyItem])
    wrapper.find('button').trigger('click')

    expect(store.state.streams[0].streamName).toBe(historyItem.streamName)
    expect(store.state.streamHistory[0].streamName).toStrictEqual(
      historyItem.streamName
    )
  })
})
