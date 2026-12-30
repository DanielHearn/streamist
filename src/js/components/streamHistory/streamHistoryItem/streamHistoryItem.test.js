import { mount } from '@vue/test-utils'
import Vuex from 'vuex'
import StreamHistoryItem from './StreamHistoryItem.vue'
import { storeConfig } from '../../../store/store'
import { history } from '../../../mockData'
import {cloneDeep} from 'lodash'
import { isValid, formatDistanceStrict, parseISO } from 'date-fns'

let wrapper
let store
const historyItem = {
  ...history[0],
  dateAdded: new Date().toISOString()
}

describe('StreamHistoryItem', () => {
  beforeEach(() => {
    store = new Vuex.Store(cloneDeep(storeConfig))
    wrapper = mount(StreamHistoryItem, {
      props: {
        history: cloneDeep(historyItem),
        currentDate: new Date(
          'Sat Jun 05 2010 00:00:00 GMT+0100 (British Summer Time)'
        ),
        smallInterface: false
      },
      global: { plugins: [store] }
    })
    store.commit('setHistory', cloneDeep([historyItem]))
    store.commit('setStreams', cloneDeep([]))
  })
  
  afterEach(() => {
    wrapper.unmount()
  })
  

  test('history', () => {
    expect(wrapper.find('.column p').text()).toBe(historyItem.streamName)
    expect(wrapper.vm.timeAdded).toMatch(/ ago$/)
  })
  
  test('currentDate', async () => {
    expect(isValid(wrapper.vm.currentDate)).toBe(true)
    expect(wrapper.vm.currentDate.toISOString()).toBe(
      '2010-06-04T23:00:00.000Z'
    )
  })

  test('timeAdded', async () => {
    const timeDifference = formatDistanceStrict(
      parseISO(historyItem.dateAdded),
      wrapper.vm.currentDate
    )

    expect(wrapper.vm.timeAdded).toBe(`${timeDifference} ago`)
    expect(wrapper.find('.sub-text').text()).toBe(
      `Watched: ${timeDifference} ago`
    )
  })

  test('play button is shown at every interface size', async () => {
    expect(wrapper.find('.button--icon').exists()).toBe(true)
    await wrapper.setProps({ smallInterface: true })

    expect(wrapper.find('.button--icon').exists()).toBe(true)
  })

  test('loadSelectedHistory', async () => {
    expect(store.state.streamHistory).toStrictEqual([historyItem])
    await wrapper.find('button').trigger('click')

    expect(store.state.streams[0].streamName).toBe(historyItem.streamName)
    expect(store.state.streamHistory[0].streamName).toStrictEqual(
      historyItem.streamName
    )
  })
})
