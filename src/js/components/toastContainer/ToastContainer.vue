<template>
  <div class="toast-container" role="status" aria-live="polite">
    <transition-group name="toast" tag="div" class="toast-list">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast"
        :class="`toast--${toast.type}`"
      >
        <span class="toast-message">{{ toast.message }}</span>
        <button
          type="button"
          class="toast-dismiss"
          aria-label="Dismiss notification"
          @click="dismissToast(toast.id)"
        >&times;</button>
      </div>
    </transition-group>
  </div>
</template>

<script src="./toastContainer.js"></script>

<style lang="scss">
@import "./toastContainer.scss";
</style>
