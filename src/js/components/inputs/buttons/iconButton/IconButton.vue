<template>
  <standard-button
    :disabled="disabled"
    :buttonClasses="buttonClasses"
    :title="title || null"
    :aria-label="title || null"
    :class="warningClass"
    class="button--icon"
  >
    <i class="material-icons" :class="iconClasses">{{iconName}}</i>
    <slot></slot>
  </standard-button>
</template>

<script src="./iconButton.js"></script>