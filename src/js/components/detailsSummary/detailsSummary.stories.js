

import DetailsSummary from './DetailsSummary.vue'

export default {
  title: 'Details Summary'
}

export const Normal = () => ({
    components: { DetailsSummary },
    template: ` 
    <details-summary>
      <template #header>Header text</template>
      <template #content>
        <p
          class="text"
        >This is the content text.</p>
      </template>
  </details-summary>`
  })

export const Multiple = () => ({
    components: { DetailsSummary },
    template: `
    <div>
      <details-summary>
        <template #header>Header text</template>
        <template #content>
          <p
            class="text"
          >This is the content text.</p>
        </template>
      </details-summary>
      <details-summary>
        <template #header>Header text</template>
        <template #content>
          <p
            class="text"
          >This is the content text.</p>
        </template>
      </details-summary>
      <details-summary>
        <template #header>Header text</template>
        <template #content>
          <p
            class="text"
          >This is the content text.</p>
        </template>
      </details-summary>
    </div>`
  })

