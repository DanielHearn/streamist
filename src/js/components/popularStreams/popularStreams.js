import IconButton from './../inputs/buttons/iconButton/IconButton.vue'
import ListItem from './../list/listItem/ListItem.vue'
import ItemList from './../list/list/ItemList.vue'
import Icons from '../../icons/icons'
import LanguageSelection from './../languageSelection/LanguageSelection.vue'

export default {
    name: 'popular-streams',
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
    },
    icons: Icons,
    methods: {
        addPopularStream: function (stream) {
            const name = stream.clean_username ? stream.clean_username.toLowerCase() : stream.user_name.toLowerCase()
            this.$store.commit('addStreamFromName', name)
        },
    }
}
