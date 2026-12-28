<!-- Drupal's "Projects" view, in every display: its rows in a grid, each one a
     DruxtEntity. A view placed in a Haven section takes the columns the
     section names as its "Views grid". One placed straight on the page keeps
     to the page's width itself. -->
<template>
  <div class="flex flex-col gap-8" :class="havenSection ? '' : 'page-width'">
    <DruxtExampleNote
      :match="`/jsonapi/views/projects/${display.id}`"
      file="components/druxt/view/Projects.vue"
      body="This list is a view in Drupal, which chooses the projects and their order. Druxt View asks for its results in one request, and Druxt Entity draws each project. This file only lays them out."
    />
    <div class="grid gap-6" :class="columns">
      <slot name="results" />
    </div>
    <slot name="pager" />
  </div>
</template>

<script>
import { VIEW_COLUMNS } from '~/utils/haven'

export default {
  inheritAttrs: false,
  inject: { havenSection: { default: null } },
  props: {
    display: { type: Object, default: () => ({}) },
    results: { type: Array, default: () => [] },
  },
  computed: {
    // One row is as wide as the view.
    columns: ({ havenSection, results }) =>
      results.length < 2
        ? ''
        : VIEW_COLUMNS[(havenSection || {}).viewsColumns] || VIEW_COLUMNS['3 columns'],
  },
}
</script>
