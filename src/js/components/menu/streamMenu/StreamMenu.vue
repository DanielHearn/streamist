<template>
  <menu-item
    :title="'Streams Management'"
    :closeTitle="'Close Streams'"
    v-on:close-menu-item="$emit('close-menu')"
  >
    <template #actions>
      <div class="menu-item-row">
        <stream-input
          v-on:submit="addStream"
          :warning="!!inputError"
        ></stream-input>
        <p v-if="inputError" class="input-error" role="alert">{{ inputError }}</p>
      </div>
    </template>
    <template #content>
      <div class="menu-item-row">
        <p class="text" v-if="!streams.length">Add streams to start watching.</p>
        <item-list class="stream-list" :small-interface="smallInterface">
          <draggable
            v-if="streams.length"
            v-model="orderedStreams"
            item-key="id"
            @start="drag=true"
            @end="drag=false"
            :handle="'.handle'"
            :removeCloneOnHide="false"
          >
            <template #item="{ element: stream }">
            <list-item
              :handleActive="true"
              :class="{'drag--active': drag}"
            >
              <template #header>
                <div class="column">
                  <p>
                    <provider-logo :provider="stream.provider" />
                    {{ stream.streamName }}
                  </p>
                </div>
                <div class="column">
                  <icon-button
                    v-if="isFavorited(stream)"
                    @click="unfavoriteStream(stream)"
                    :iconName="$options.icons.favorite"
                    :title="'Remove channel from favorites'"
                    :class="['button--unfavorite button--secondary']"
                  />
                  <icon-button
                    v-else
                    @click="favoriteStream(stream)"
                    :iconName="$options.icons.unfavorite"
                    :title="'Add channel to favorites'"
                    :class="['button--favorite button--secondary']"
                  />
                  <icon-button
                    @click="removeStream(stream)"
                    :iconName="$options.icons.remove"
                    title="Remove Stream"
                    :class="['button--remove']"
                  />
                </div>
              </template>
            </list-item>
            </template>
          </draggable>
        </item-list>
      </div>
    </template>
  </menu-item>
</template>

<script src="./streamMenu.js"></script>

<style lang="scss">
@import "./streamMenu.scss";
</style>