<template>
  <div class="menu-item" role="region" :aria-label="title">
    <div class="menu-item-header">
      <h2 class="text-heading">{{title}}</h2>
      <icon-button
        class="button--secondary"
        @click.native="$emit('close-menu-item')"
        :title="closeTitle"
        :iconName="$options.icons.close"
      ></icon-button>
    </div>
    <div class="menu-item-actions" v-if="$slots.actions">
      <slot name="actions"></slot>
    </div>
    <div class="menu-item-content" v-if="$slots.content">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script src="./menuItem.js"></script>

<style lang="scss">
@import "./menuItem.scss";
</style>