<template>
  <list-item class="stream-history-item">
    <template slot="header">
      <div class="column">
        <p>
          <provider-logo :provider="history.provider" />
          {{ history.streamName }}
        </p>
      </div>
      <div class="column">
        <icon-button
          :iconName="$options.icons.play"
          :buttonClasses="'button--accent'"
          title="Watch stream"
          @click.native="loadSelectedHistory"
        />
      </div>
    </template>
    <p slot="content" class="sub-text">Watched: {{ timeAdded }}</p>
  </list-item>
</template>

<script src="./streamHistoryItem.js"></script>

<style lang="scss">
@import "./streamHistoryItem.scss";
</style>