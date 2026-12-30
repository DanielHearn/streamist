import IconButton from './../inputs/buttons/iconButton/IconButton.vue'
import ListItem from './../list/listItem/ListItem.vue'
import ItemList from './../list/list/ItemList.vue'
import Icons from '../../icons/icons'
import LanguageSelection from './../languageSelection/LanguageSelection.vue'
import StandardButton from './../inputs/buttons/standardButton/StandardButton.vue'

export default {
    name: 'popular-streams',
    inject: {
        retryPopularStreams: { default: () => () => {} }
    },
    props: {
        compact: {
            type: Boolean,
            default: false
        }
    },
    components: {
        ItemList,
        ListItem,
        IconButton,
        LanguageSelection,
        StandardButton,
    },
    icons: Icons,
    computed: {
        status () {
            return this.$store.state.popularStreamsStatus
        },
        hasStreams () {
            return this.$store.state.popularStreams.length > 0
        },
        // Only the initial and loading states show the grey placeholder cards.
        showPlaceholder () {
            return !this.hasStreams && (this.status === 'idle' || this.status === 'loading')
        }
    },
    methods: {
        retry: function () {
            this.retryPopularStreams()
        },
        addPopularStream: function (stream) {
            const name = stream.clean_username ? stream.clean_username.toLowerCase() : stream.user_name.toLowerCase()
            this.$store.commit('addStreamFromName', name)
        },
    }
}
