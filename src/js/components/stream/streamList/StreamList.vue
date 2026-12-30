<template>
  <div class="streams-container">
    <draggable
      v-if="streams.length"
      class="streams"
      :class="[layoutClass, streamLengthClass, {'many-streams': streams.length >= 4}]"
      v-model="orderedStreams"
      item-key="embedPlayerID"
      @start="drag=true"
      @end="drag=false"
      ghostClass="ghost"
      handle=".handle"
      filter=".stream-player"
      forceFallback="true"
      fallbackTolerance="1"
      removeCloneOnHide="false"
    >
      <template #item="{ element: stream, index }">
        <stream-item
          class="draggable stream"
          :stream="stream"
          :numStreams="streams.length"
          :isFirstStream="index === 0"
          :hover="drag"
          :favorites="favorites"
          :smallInterface="smallInterface"
        />
      </template>
    </draggable>
    <div v-else class="placeholder">
      <slot name="placeholder"></slot>
    </div>
  </div>
</template>

<script src="./streamList.js"></script>

<style lang="scss">
@import "./streamList.scss";
</style>