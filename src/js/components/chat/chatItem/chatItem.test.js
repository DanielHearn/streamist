import { mount } from '@vue/test-utils'
import ChatItem from './ChatItem.vue'
import { streams } from './../../../mockData'

const chat = {
  streamName: 'twitch',
  index: 0
}

describe('ChatItem', () => {
  const wrapper = mount(ChatItem, {
    props: {
      streams: streams,
      chat: chat,
      removeAvailable: false
    }
  })

  test('Stream dropdown', async () => {
    const options = wrapper.findAll('select option')

    expect(options[0].text()).toBe(chat.streamName)
    for (let i = 1; i < streams.length; i++) {
      expect(options[i].text()).toBe(streams[i].streamName)
    }
  })

  test('id', async () => {
    expect(wrapper.vm.id).toBe(`embed-chat-${chat.streamName}`)
  })

  test('src', async () => {
    expect(wrapper.vm.src).toBe(
      `https://www.twitch.tv/embed/${chat.streamName}/chat?parent=${window.location.hostname}`
    )
  })

  test('filteredStreams', async () => {
    expect(wrapper.vm.filteredStreams).toStrictEqual(
      streams.filter(stream => {
        return stream.streamName !== wrapper.vm.newChatName
      })
    )
  })

  test('removeAvailable', async () => {
    expect(wrapper.find('button[title="Remove Chat"]').exists()).toBe(false)
    await wrapper.setProps({ removeAvailable: true })

    expect(wrapper.find('button[title="Remove Chat"]').exists()).toBe(true)
  })

  test('loadChat', async () => {
    const newName = 'twitchpresents'
    wrapper.vm.newChatName = newName
    await wrapper.vm.$nextTick()
    wrapper.vm.loadChat()

    expect(wrapper.emitted()['load-chat'][0]).toStrictEqual([chat, newName])
  })

  test('removeChat', async () => {
    await wrapper.find('button[title="Remove Chat"]').trigger('click')

    expect(wrapper.emitted()['remove-chat'][0]).toStrictEqual([chat])
  })

  test('refresh hidden', async () => {
    await wrapper.find('button[title="Refresh Chat"]').trigger('click')

    expect(wrapper.vm.chatVisible).toBe(false)
  })

  test('refresh vsible', async () => {
    await new Promise(resolve => setTimeout(resolve, 20))
    expect(wrapper.vm.chatVisible).toBe(true)
  }, 50)
})
