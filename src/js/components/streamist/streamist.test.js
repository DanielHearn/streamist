import StreamistApp from './streamist'

describe('StreamistApp initialization', () => {
  test('loads stored data before adding streams from the URL', async () => {
    let finishLoadingStoredData
    const storedData = new Promise(resolve => {
      finishLoadingStoredData = resolve
    })
    const calls = []

    const initialization = StreamistApp.created.call({
      loadAPI: () => calls.push('loadAPI'),
      checkScreenSize: () => calls.push('checkScreenSize'),
      loadStoredData: () => {
        calls.push('loadStoredData')
        return storedData
      },
      loadURLSettings: () => calls.push('loadURLSettings'),
      getURLStreamParam: () => calls.push('getURLStreamParam'),
      startURLSync: () => calls.push('startURLSync')
    })

    expect(calls).toEqual(['loadAPI', 'checkScreenSize', 'loadStoredData'])

    finishLoadingStoredData()
    await initialization

    expect(calls).toEqual([
      'loadAPI',
      'checkScreenSize',
      'loadStoredData',
      'loadURLSettings',
      'getURLStreamParam',
      'startURLSync'
    ])
  })
})
