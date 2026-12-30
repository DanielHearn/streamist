import { notificationState, dismissToast } from './../../notifications/notifications'

export default {
  name: 'toast-container',
  computed: {
    toasts () {
      return notificationState.toasts
    }
  },
  methods: {
    dismissToast: dismissToast
  }
}
