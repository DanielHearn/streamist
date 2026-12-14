<template>
  <menu-item
    :title="'Channel Favorites'"
    :closeTitle="'Close Favorites'"
    v-on:close-menu-item="$emit('close-menu')"
  >
    <template slot="actions">
      <div class="menu-item-row">
        <input-form
          placeholder="Twitch channel or YouTube channel ID / live URL"
          v-on:submit="favoriteChannel"
          button-icon-name="favorite"
          button-title="Add favorite"
          :warning="!!inputError"
        ></input-form>
        <p v-if="inputError" class="input-error" role="alert">{{ inputError }}</p>
      </div>
      <!--<div class="menu-item-row">
        <standard-button
          @click.native="clearFavorites"
          :disabled="!favoritesAvailable"
          :buttonClasses="'button--secondary'"
        >Clear Favorites</standard-button>
      </div>-->
    </template>
    <template slot="content">
      <div class="stream-favorites" v-if="streamFavorites">
        <div class="menu-item-row">
          <p class="text" v-if="!favoritesAvailable">No channels in your favorites.</p>
          <item-list>
            <list-item v-for="favorite in orderedFavorites" :key="favorite.id">
              <template slot="header">
                <div class="column">
                  <p>
                    <provider-logo :provider="favorite.provider" />
                    {{ favorite.streamName }}
                  </p>
                </div>
                <div class="column">
                  <icon-button
                    :iconName="$options.icons.favorite"
                    :buttonClasses="'button--secondary'"
                    title="Remove channel from favorites"
                    @click.native="unfavoriteChannel(favorite)"
                  />
                  <icon-button
                    :iconName="$options.icons.play"
                    :buttonClasses="'button--accent'"
                    title="Watch favorite"
                    @click.native="loadFavorite(favorite)"
                  />
                </div>
              </template>
            </list-item>
          </item-list>
        </div>
      </div>
    </template>
  </menu-item>
</template>

<script src="./favoritesMenu.js"></script>

<style lang="scss">
@import "./favoritesMenu.scss";
</style>