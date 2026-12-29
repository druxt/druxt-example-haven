import { DruxtViewsViewMixin } from 'druxt-views'
import { VIEW_COLUMNS } from '~/utils/haven'

// For a view's wrapper whose rows are a grid of cards. A view placed in a
// Haven section takes the columns the section names as its "Views grid", which
// the section's wrapper provides. Anywhere else it has three.
export default {
  mixins: [DruxtViewsViewMixin],
  inheritAttrs: false,
  inject: { havenSection: { default: null } },
  computed: {
    // One row is as wide as the view.
    columns: ({ havenSection, results }) =>
      results.length < 2
        ? ''
        : VIEW_COLUMNS[(havenSection || {}).viewsColumns] || VIEW_COLUMNS['3 columns'],
  },
}
