<template>
  <menu-item
    :title="'Stream Layouts'"
    :closeTitle="'Close Layout Options'"
    v-on:close-menu-item="$emit('close-menu')"
  >
    <template #content>
    <div class="menu-item-row">
      <div class="menu-item-row">
        <p class="text-sub-heading">Chat location</p>
        <div class="segmented" role="group" aria-label="Chat location">
          <button
            type="button"
            class="segmented__option"
            :class="{'active': chatLocation === 'left'}"
            :aria-pressed="chatLocation === 'left' ? 'true' : 'false'"
            @click="chatLocation = 'left'"
          >Left</button>
          <button
            type="button"
            class="segmented__option"
            :class="{'active': chatLocation === 'right'}"
            :aria-pressed="chatLocation === 'right' ? 'true' : 'false'"
            @click="chatLocation = 'right'"
          >Right</button>
        </div>
      </div>
      <div class="menu-item-row">
        <p class="text-sub-heading">Layout</p>
        <p class="text sub-text">Select a layout to apply it to your streams.</p>
      </div>
      <div class="layouts-demo-container">
        <item-list>
          <layout-demo
            v-for="layout in $options.config.availableLayouts"
            :key="layout.id"
            :active="currentLayout.id === layout.id"
            :small-interface="smallInterface"
            :layout="layout"
            :streams="streams"
            v-on:change-layout="changeLayout"
          />
        </item-list>
      </div>
    </div>
    </template>
  </menu-item>
</template>

<script src="./layoutMenu.js"></script>

<style lang="scss">
@import "./layoutMenu.scss";
</style>
