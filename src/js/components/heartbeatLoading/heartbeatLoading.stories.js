

import HeartbeatLoading from './HeartbeatLoading.vue'

export default {
  title: 'Heartbeat Loading'
}

export const Normal = () => ({
    components: { HeartbeatLoading },
    template: `
    <heartbeat-loading/>`
  })

export const CustomColor = () => ({
    components: { HeartbeatLoading },
    template: `
    <heartbeat-loading :color="'red'"/>`
  })

export const Hidden = () => ({
    components: { HeartbeatLoading },
    template: `
    <div style="background: #21af89; display: flex; justify-content: center;">
     <heartbeat-loading :active="false"/>
    </div>`
  })

export const InContainer = () => ({
    components: { HeartbeatLoading },
    template: `
    <div style="background: #21af89; display: flex; justify-content: center;">
     <heartbeat-loading/>
    </div>`
  })

