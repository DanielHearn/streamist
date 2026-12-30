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
        >
            <template #option="option">
                <span class="language-option">
                    <span :class="['fi', flagClass(option.value)]" aria-hidden="true"></span>
                    <span>{{ option.label }}</span>
                </span>
            </template>
            <template #selected-option="option">
                <span class="language-option">
                    <span :class="['fi', flagClass(option.value)]" aria-hidden="true"></span>
                    <span>{{ option.label }}</span>
                </span>
            </template>
        </v-select>
    </div>
</template>

<script src="./languageSelection.js"></script>

<style lang="scss">
@import "./languageSelection.scss";
</style>
