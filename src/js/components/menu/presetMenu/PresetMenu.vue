<template>
  <menu-item
    :title="'Stream Presets'"
    :closeTitle="'Close Settings'"
    v-on:close-menu-item="$emit('close-menu')"
  >
    <template #actions>
      <div class="menu-item-row">
        <input-form
          v-on:submit="createPreset"
          placeholder="Preset Name"
          button-icon-name="add"
          button-title="Create preset"
        ></input-form>
      </div>
      <div class="menu-item-row">
        <standard-button
          @click="saveCurrentAsPreset"
          :disabled="noStreams"
          :buttonClasses="'button--secondary'"
        >Save Streams as Preset</standard-button>
      </div>
    </template>

    <template #content>
      <div class="menu-item-row">
        <p class="text" v-if="presetsDisabled">No presets saved</p>
        <item-list v-if="!presetsDisabled">
          <preset-listing
            v-for="preset in streamPresets"
            :key="preset.id"
            :preset="preset"
            :edit-mode="currentlyEditedPreset === preset.id"
            :small-interface="$store.state.smallInterface"
            v-on:edit-preset="editPreset"
          ></preset-listing>
        </item-list>
      </div>
    </template>
  </menu-item>
</template>

<script src="./presetMenu.js"></script>

<style lang="scss">
@import "./presetMenu.scss";
</style>