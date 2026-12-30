<template>
  <div class="stream-entry-input">
    <details ref="providerPicker" class="stream-provider-picker">
      <summary :aria-label="`Platform: ${providerLabel}`" :title="`Platform: ${providerLabel}`">
        <provider-logo :provider="provider" />
        <i class="material-icons" aria-hidden="true">arrow_drop_down</i>
      </summary>
      <div class="stream-provider-options">
        <button
          type="button"
          aria-label="Select Twitch"
          title="Twitch"
          @click="selectProvider('twitch')"
        >
          <provider-logo provider="twitch" />
        </button>
        <button
          type="button"
          aria-label="Select YouTube"
          title="YouTube"
          @click="selectProvider('youtube')"
        >
          <provider-logo provider="youtube" />
        </button>
        <button
          type="button"
          aria-label="Select Kick"
          title="Kick"
          @click="selectProvider('kick')"
        >
          <provider-logo provider="kick" />
        </button>
      </div>
    </details>
    <input-form
      :placeholder="placeholder"
      button-icon-name="play"
      :button-title="buttonTitle"
      :warning="warning"
      @submit="submit"
    />
  </div>
</template>

<script src="./streamInput.js"></script>

<style lang="scss">
@import "./streamInput.scss";
</style>
