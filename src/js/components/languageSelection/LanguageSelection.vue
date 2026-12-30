<template>
    <div class="language-selection">
        <v-select
            :modelValue="languages"
            :options="unusedLanguages"
            :multiple="true"
            autocomplete="on"
            placeholder="Language"
            @update:modelValue="changeLanguages"
            :components="vSelectComponents"
        />
    </div>
</template>

<script src="./languageSelection.js"></script>

<style lang="scss">
@import "./languageSelection.scss";
</style>