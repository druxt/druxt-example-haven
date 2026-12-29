<!-- Drupal's "Blog" view, in every display: its rows in a grid, each one a
     DruxtEntity. A view placed in a Haven section takes the columns the
     section names as its "Views grid". One placed straight on the page keeps
     to the page's width itself. -->
<template>
  <div class="flex flex-col gap-8" :class="havenSection ? '' : 'page-width'">
    <DruxtExampleNote
      :match="`/jsonapi/views/blog/${display.id}`"
      file="components/druxt/view/Blog.vue"
      body="This list is a view in Drupal, which chooses the posts and their order. Druxt View asks for its results in one request, and Druxt Entity draws each post. This file only lays them out."
    />
    <div class="grid gap-6" :class="columns">
      <slot name="results" />
    </div>
    <slot name="pager" />
  </div>
</template>

<script>
import view from '~/mixins/view'

export default {
  mixins: [view],
}
</script>
