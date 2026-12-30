

import ItemList from './ItemList.vue'

export default {
  title: 'List'
}

export const Normal = () => ({
    components: { ItemList },
    template: `
    <item-list>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
      <li>Item 4</li>
    </item-list>`
  })

export const RowLayout = () => ({
    components: { ItemList },
    template: `
    <item-list :layout="'row'">
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
      <li>Item 4</li>
    </item-list>`
  })

export const GridLayout = () => ({
    components: { ItemList },
    template: `
    <item-list :layout="'grid'">
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
      <li>Item 4</li>
    </item-list>`
  })

