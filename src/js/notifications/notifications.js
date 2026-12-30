import { reactive } from 'vue'

// Shared list of toast notifications shown by ToastContainer.
// Kept small so a burst of actions can't fill the screen.
const MAX_TOASTS = 3
const DEFAULT_DURATION = 3000

export const notificationState = reactive({
  toasts: []
})

let nextId = 1

export const dismissToast = function (id) {
  const index = notificationState.toasts.findIndex(toast => toast.id === id)
  if (index !== -1) {
    notificationState.toasts.splice(index, 1)
  }
}

// type is 'success' or 'error'; the toast removes itself after duration (ms)
export const showToast = function (message, type = 'success', duration = DEFAULT_DURATION) {
  const id = nextId++
  notificationState.toasts.push({ id, message, type })

  if (notificationState.toasts.length > MAX_TOASTS) {
    notificationState.toasts.shift()
  }

  setTimeout(() => dismissToast(id), duration)
  return id
}
