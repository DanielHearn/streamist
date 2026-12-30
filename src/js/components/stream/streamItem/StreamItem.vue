<template>
  <div
    class="stream"
    :class="[{active: hover}, 'stream--' + stream.embedPlayerID]"
    @mouseenter="pointerEnter"
    @mousemove="checkMovement"
    @mouseleave="pointerLeave"
  >
    <div v-if="displayControls && !smallInterface">
      <control-bar :class="{active: hover || (pointerInside && componentHover)}">
        <span
          v-if="numStreams > 1"
          class="material-icons handle text--white"
          title="Reorder stream"
        >drag_handle</span>
        <a
          class="url"
          :href="streamUrl"
          target="_blank"
          title="Open stream"
        >
          <provider-logo :provider="streamProvider" />
          <span>{{ stream.streamName }}</span>
        </a>
        <icon-button
          :iconName="favorited ? $options.icons.favorite : $options.icons.unfavorite"
          :title="favorited ? 'Remove channel from favorites' : 'Add channel to favorites'"
          @click.native="favoriteChannel"
          :class="['button--favorite']"
        />
        <icon-button
          :iconName="$options.icons.refresh"
          title="Refresh Stream"
          @click.native="refresh"
          :class="['button--refresh']"
        />
        <icon-button
          :iconName="$options.icons.remove"
          title="Remove Stream"
          @click.native="remove"
          :class="['button--remove']"
        />
      </control-bar>
    </div>
    <div class="stream-main">
      <div class="stream-overlay" :class="{active: hover}"></div>
      <div v-if="streamProvider === 'youtube'" class="stream-player">
        <iframe
          :key="youtubeEmbedUrl + playerRefreshKey"
          :src="youtubeEmbedUrl"
          :title="streamLabel"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
      <div v-else class="stream-player" draggable="false" :id="stream.embedPlayerID"></div>
    </div>
  </div>
</template>

<script src="./streamItem.js"></script>

<style lang="scss">
@import "./streamItem.scss";
</style>