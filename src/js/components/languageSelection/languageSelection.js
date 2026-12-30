import Languages from '../../languages/languages'
import vSelect from 'vue-select'
import 'vue-select/dist/vue-select.css'
import { h } from 'vue'
import { mapState } from 'vuex';
import Icons from './../../icons'

const Deselect = {
    render: () => h('i', {class: 'material-icons'}, Icons.close),
}

export default {
    name: 'language-selection',
    components: {
        vSelect
    },
    computed: {
        ...mapState({
            languages: state => state.options.popularStreamLanguages,
            unusedLanguages: state => Languages.filter(
                language => {
                    return !state.options.popularStreamLanguages.some(chosenLanguage => chosenLanguage.value === language.value)}

            )
        }),
        vSelectComponents: () => ({ Deselect }),
    },
    methods: {
        changeLanguages: function (languages) {
            const options = this.$store.state.options
            options.popularStreamLanguages = languages
            this.$store.commit('setOptions', options)
        }
    }
}
