<template>
  <menu-item :title="'Help'" :closeTitle="'Close Help'" v-on:close-menu-item="$emit('close-menu')">
    <template slot="content">
      <div class="menu-item-row">
        <details-summary :headerClasses="'button--accent'">
          <template slot="header">Watching Twitch channels</template>
          <template slot="content">
            <p class="text">Type a channel name into the input at the top of the page and click watch.</p>
          </template>
        </details-summary>
        <details-summary :headerClasses="'button--accent'">
          <template slot="header">Reordering streams</template>
          <template slot="content">
            <p class="text">Hover over a stream, then drag its handle to a new position.</p>
          </template>
        </details-summary>
        <details-summary :headerClasses="'button--accent'">
          <template slot="header">Using Layouts</template>
          <template slot="content">
            <p class="text">Use the Layouts tab on the left menu to change how your streams are arranged.</p>
          </template>
        </details-summary>
        <details-summary :headerClasses="'button--accent'">
          <template slot="header">Using Favorites</template>
          <template slot="content">
            <p class="text">Hover over a stream and click the heart to favorite it.</p>
            <p class="text">You can also add a channel from the Favorites tab by entering its name and clicking the favorite button.</p>
            <p class="text">In the Favorites tab, remove channels or click play to add them to your streams.</p>
          </template>
        </details-summary>
        <details-summary :headerClasses="'button--accent'">
          <template slot="header">Using Presets</template>
          <template slot="content">
            <p class="text">Create presets, play them, and manage them in the Presets tab.</p>
            <p>To create one, enter a name in 'Preset Name' and click the add button. You can rename it later.</p>
            <p>To delete a preset, click the bin button beside its edit icon.</p>
            <p>To edit a preset, open its edit menu. From there you can add channels by name, remove them with the bin button, or drag them to reorder.</p>
          </template>
        </details-summary>
        <details-summary :headerClasses="'button--accent'">
          <template slot="header">Using Channel History</template>
          <template slot="content">
            <p class="text">The last 20 channels you viewed appear in the History tab.</p>
            <p class="text">Click 'Watch' beside a channel to open it again.</p>
          </template>
        </details-summary>
        <details-summary :headerClasses="'button--accent'">
          <template slot="header">Using Chat</template>
          <template slot="content">
            <p class="text">Chat is available once at least one stream is playing. Use the dropdown to choose which chat to show.</p>
            <p>Click 'Add Chat' to open more chats. You can add up to one per stream.</p>
            <p>Show or hide chat with the chat button and arrow in the top-right of the navigation bar.</p>
          </template>
        </details-summary>
      </div>
    </template>
  </menu-item>
</template>

<script src="./helpMenu.js"></script>

<style lang="scss">
@import "./helpMenu.scss";
</style>
