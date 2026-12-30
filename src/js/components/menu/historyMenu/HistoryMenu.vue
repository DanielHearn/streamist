<template>
  <menu-item
    :title="'Channel History'"
    :closeTitle="'Close History'"
    v-on:close-menu-item="$emit('close-menu')"
  >
    <template #actions>
      <div class="menu-item-row">
        <standard-button
          @click="clearHistory"
          :disabled="!historyAvailable"
          :buttonClasses="'button--secondary'"
        >Clear History</standard-button>
      </div>
    </template>
    <template #content>
      <div class="menu-item-row">
        <stream-history-controls
          :stream-history="streamHistory"
          :small-interface="$store.state.smallInterface"
        />
      </div>
    </template>
  </menu-item>
</template>

<script src="./historyMenu.js"></script>