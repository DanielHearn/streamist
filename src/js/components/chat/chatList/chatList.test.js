import { mount } from '@vue/test-utils'
import ChatList from './ChatList.vue'
import { streams } from '../../../mockData'
import { cloneDeep } from 'lodash'

const chats = [
  {
    streamName: 'twitch',
    index: 0
  },
  {
    streamName: 'twitchpresents',
    index: 1
  }
]

describe('ChatList', () => {
  test('initial stream', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })

    expect(wrapper.vm.chats.length).toBe(1)
    expect(wrapper.vm.chats[0].streamName).toBe(streams[0].streamName)
  })

  test('chatsVisible', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })

    expect(wrapper.find('.chat-list').exists()).toBe(true)

    await wrapper.setProps({ chatsVisible: false })

    expect(wrapper.find('.chat-list').exists()).toBe(false)
  })

  test('removeAvailable', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })

    expect(wrapper.vm.removeAvailable).toBe(false)

    wrapper.vm.chats = cloneDeep(chats)

    await wrapper.vm.$nextTick()

    expect(wrapper.vm.removeAvailable).toBe(true)
  })

  test('maxChats', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })

    expect(wrapper.vm.maxChats).toBe(false)

    wrapper.vm.chats = cloneDeep(chats)

    await wrapper.vm.$nextTick()

    expect(wrapper.vm.maxChats).toBe(true)
  })

  test('createChatObject', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })
    const chatObject = wrapper.vm.createChatObject('twitchpresents')

    expect(chatObject).toStrictEqual({
      streamName: 'twitchpresents',
      index: wrapper.vm.chats.length
    })
  })

  test('addChat', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })
    await wrapper.find('.add-chat-container button').trigger('click')

    expect(wrapper.findAll('.stream-chat').length).toBe(2)
    expect(wrapper.vm.chats[1].streamName).toBe(streams[1].streamName)
  })

  test('removeChat', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })
    wrapper.vm.chats = cloneDeep(chats)
    await wrapper.vm.$nextTick()
    wrapper.vm.removeChat(wrapper.vm.chats[1])
    await wrapper.vm.$nextTick()

    expect(wrapper.findAll('.stream-chat').length).toBe(1)
    expect(wrapper.vm.chats[0].streamName).toBe(streams[0].streamName)
  })

  test('getNewChat', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })
    const newChat = wrapper.vm.getNewChatName('twitchpresents')
    expect(newChat).toStrictEqual({
      streamName: streams[streams.length - 1].streamName,
      index: streams.length - 1
    })
  })

  test('loadChat', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true
      }
    })

    wrapper.vm.chats = chats.slice(0, 1)

    await wrapper.vm.$nextTick()
    expect(wrapper.vm.chats).toStrictEqual([
      {
        streamName: 'twitch',
        index: 0
      }
    ])

    wrapper.vm.loadChat(wrapper.vm.chats[0], 'twitchpresents')
    expect(wrapper.vm.chats).toStrictEqual([
      {
        streamName: 'twitchpresents',
        index: 1
      }
    ])
  })

  test('filteredStreams', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: [
          {
            streamName: 'twitch',
            id: '7ja1htp',
            dateAdded: '2019-06-12T15:14:10.051Z',
            embedPlayerID: 'embed-player-twitch-7ja1htp'
          },
          {
            streamName: 'twitch',
            id: '8ja1hth',
            dateAdded: '2019-06-12T15:14:15.051Z',
            embedPlayerID: 'embed-player-twitch-8ja1hth'
          },
          {
            streamName: 'twitchpresents',
            id: '7ja1htd',
            dateAdded: '2019-06-12T15:16:10.051Z',
            embedPlayerID: 'embed-player-twitchpresents-7ja1htp'
          }
        ],
        chatsVisible: true
      }
    })

    expect(wrapper.vm.filteredStreams).toStrictEqual([
      {
        streamName: 'twitch',
        id: '7ja1htp',
        dateAdded: '2019-06-12T15:14:10.051Z',
        embedPlayerID: 'embed-player-twitch-7ja1htp'
      },
      {
        streamName: 'twitchpresents',
        id: '7ja1htd',
        dateAdded: '2019-06-12T15:16:10.051Z',
        embedPlayerID: 'embed-player-twitchpresents-7ja1htp'
      }
    ])
  })
})

describe('ChatList initialChannels', () => {
  const names = wrapper => wrapper.vm.chats.map(chat => chat.streamName)

  test('opens chats for the given channels in order', () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true,
        initialChannels: ['twitchpresents', 'twitch']
      }
    })

    expect(names(wrapper)).toEqual(['twitchpresents', 'twitch'])
  })

  test('matches channel names regardless of case', () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true,
        initialChannels: ['TwitchPresents']
      }
    })

    expect(names(wrapper)).toEqual(['twitchpresents'])
  })

  test('ignores unknown and repeated channels', () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true,
        initialChannels: ['nope', 'twitch', 'twitch']
      }
    })

    expect(names(wrapper)).toEqual(['twitch'])
  })

  test('falls back to the first stream when no channel matches', () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true,
        initialChannels: ['nope']
      }
    })

    expect(names(wrapper)).toEqual(['twitch'])
  })

  test('reports the open chats', async () => {
    const wrapper = mount(ChatList, {
      props: {
        streams: streams,
        chatsVisible: true,
        initialChannels: ['twitchpresents']
      }
    })

    await wrapper.vm.$nextTick()

    const events = wrapper.emitted('channels-change')
    expect(events[events.length - 1][0]).toEqual(['twitchpresents'])
  })
})
