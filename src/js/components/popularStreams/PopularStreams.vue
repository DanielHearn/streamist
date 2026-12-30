<template>
    <div
        class="popular-streams"
        :class="{ 'popular-streams--placeholder': showPlaceholder, 'popular-streams--single-column': compact }"
        :aria-busy="showPlaceholder ? 'true' : 'false'"
    >
        <language-selection />
        <p v-if="showPlaceholder" class="sr-only" role="status">Loading popular streams</p>
        <item-list :layout="'grid'" class="popular-streams-list" v-if="hasStreams" aria-label="Popular streams">
            <div
                v-for="(stream, index) in $store.state.popularStreams"
                :key="index"
                v-on:click="addPopularStream(stream)"
                class="popular-streams-item-container"
            >
                <img
                class="popular-streams-item-image"
                :src="stream.thumbnail || 'img/placeholderStreamThumbnail.png'"
                :alt="stream.user_name + '\'s stream thumbnail'"
                />
                <list-item class="popular-streams-item">
                <template slot="header">
                    <div class="column">
                    <p>{{ stream.user_name }}</p>
                    </div>
                    <div class="column">
                    <icon-button
                        :iconName="$options.icons.play"
                        :buttonClasses="'button--accent'"
                        :title="'Watch ' + stream.user_name"
                    />
                    </div>
                </template>
                <template slot="content" v-if="stream.game_name && stream.viewer_count">
                    <div class="column stream-details">
                    <span class="stream-name">
                        <i class="material-icons" aria-hidden="true">{{ $options.icons.game }}</i>
                        {{stream.game_name}}
                    </span>
                    <span class="viewer" v-if="!$store.state.smallInterface">
                        <i class="material-icons" aria-hidden="true">{{ $options.icons.group }}</i>
                        {{stream.formatted_viewer_count}}k
                    </span>
                    </div>
                </template>
                </list-item>
            </div>
        </item-list>
        <div v-else-if="status === 'error'" class="popular-streams-status" role="alert">
            <p class="text">Popular streams could not be loaded.</p>
            <standard-button :buttonClasses="'button--secondary'" @click.native="retry">Try again</standard-button>
        </div>
        <p v-else-if="status === 'empty'" class="text popular-streams-status" role="status">
            No popular streams right now. Try choosing other languages in Settings.
        </p>
        <item-list v-else :layout="'grid'" class="popular-streams-list" aria-hidden="true">
            <div v-for="i in 12" :key="i" class="popular-streams-item-container">
                <div class="popular-streams-item-image" />
                <list-item class="popular-streams-item">
                <template slot="header">
                    <div class="column">
                    <p>.</p>
                    </div>
                    <div class="column"></div>
                </template>
                <template slot="content">
                    <div class="column stream-details">
                    <span class="stream-name"></span>
                    <span>.</span>
                    </div>
                </template>
                </list-item>
            </div>
        </item-list>
    </div>
</template>

<script src="./popularStreams.js"></script>

<style lang="scss">
@import "./popularStreams.scss";
</style>
