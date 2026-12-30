

import PresetListing from './PresetListing.vue'
import { preset } from './../../../mockData'

export default {
  title: 'Preset Listing'
}

export const Normal = () => ({
    components: { PresetListing },
    data () {
      return {
        preset: preset
      }
    },
    template: `
  <preset-listing
  :preset="preset"
  :editMode="false"
  ></preset-listing>`
  })

export const EditActive = () => ({
    components: { PresetListing },
    data () {
      return {
        preset: preset
      }
    },
    template: `
  <preset-listing
  :preset="preset"
  :editMode="true"
  ></preset-listing>`
  })

