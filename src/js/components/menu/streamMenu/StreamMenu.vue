<template>
  <menu-item
    :title="'Streams Management'"
    :closeTitle="'Close Streams'"
    v-on:close-menu-item="$emit('close-menu')"
  >
    <template slot="actions">
      <div class="menu-item-row">
        <stream-input
          v-on:submit="addStream"
          :warning="!!inputError"
        ></stream-input>
        <p v-if="inputError" class="input-error" role="alert">{{ inputError }}</p>
      </div>
    </template>
    <template slot="content">
      <div class="menu-item-row">
        <p class="text" v-if="!streams.length">Add streams to start watching.</p>
        <item-list class="stream-list" :small-interface="smallInterface">
          <draggable
            v-if="streams.length"
            v-model="orderedStreams"
            @start="drag=true"
            @end="drag=false"
            :handle="'.handle'"
            :removeCloneOnHide="false"
          >
            <list-item
              v-for="stream in streams"
              :key="stream.id"
              :handleActive="true"
              :class="{'drag--active': drag}"
            >
              <template slot="header">
                <div class="column">
                  <p>
                    <provider-logo :provider="stream.provider" />
                    {{ stream.streamName }}
                  </p>
                </div>
                <div class="column">
                  <icon-button
                    v-if="isFavorited(stream)"
                    @click.native="unfavoriteStream(stream)"
                    :iconName="$options.icons.favorite"
                    :title="'Remove channel from favorites'"
                    :class="['button--unfavorite button--secondary']"
                  />
                  <icon-button
                    v-else
                    @click.native="favoriteStream(stream)"
                    :iconName="$options.icons.unfavorite"
                    :title="'Add channel to favorites'"
                    :class="['button--favorite button--secondary']"
                  />
                  <icon-button
                    @click.native="removeStream(stream)"
                    :iconName="$options.icons.remove"
                    title="Remove Stream"
                    :class="['button--remove']"
                  />
                </div>
              </template>
            </list-item>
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