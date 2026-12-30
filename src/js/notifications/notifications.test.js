import { notificationState, showToast, dismissToast } from './notifications'

describe('notifications', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    notificationState.toasts.splice(0)
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  test('showToast adds a toast with its message and type', () => {
    showToast('Saved', 'error')
    expect(notificationState.toasts).toEqual([
      expect.objectContaining({ message: 'Saved', type: 'error' })
    ])
  })

  test('toasts are removed after their duration', () => {
    showToast('Short lived', 'success', 1000)
    jest.advanceTimersByTime(999)
    expect(notificationState.toasts).toHaveLength(1)
    jest.advanceTimersByTime(1)
    expect(notificationState.toasts).toHaveLength(0)
  })

  test('dismissToast removes only the matching toast', () => {
    const first = showToast('First')
    showToast('Second')
    dismissToast(first)
    expect(notificationState.toasts.map(toast => toast.message)).toEqual(['Second'])
  })

  test('keeps at most three toasts, dropping the oldest', () => {
    showToast('One')
    showToast('Two')
    showToast('Three')
    showToast('Four')
    expect(notificationState.toasts.map(toast => toast.message)).toEqual(['Two', 'Three', 'Four'])
  })
})
