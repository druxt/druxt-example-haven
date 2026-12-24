<!-- A piece of Drupal's content in a list, as daisyUI's `card`: a blog post
     or a project in a view's rows, in the `card` view mode or any other that
     has no wrapper of its own. In Drupal a Canvas content template draws
     these, which @druxt-contrib/canvas does not render, so DruxtEntity does,
     through this wrapper: its name, DruxtEntityNode, is the entity type's. -->
<template>
  <article class="card h-full overflow-hidden border border-base-300 bg-base-100 shadow-sm">
    <figure v-if="image.src">
      <HavenMedia :media="image" class="aspect-video w-full object-cover" />
    </figure>
    <div class="card-body">
      <p v-if="kind" class="flex-none"><span class="badge badge-secondary badge-outline">{{ kind }}</span></p>
      <h3 class="card-title">
        <NuxtLink v-if="path" :to="path" class="link-hover link">{{ entity.attributes.title }}</NuxtLink>
        <template v-else>{{ entity.attributes.title }}</template>
      </h3>
      <p v-if="entity.attributes.field_description">{{ entity.attributes.field_description }}</p>
    </div>
  </article>
</template>

<script>
import { NODE_QUERY, picture } from '~/utils/content'

const KINDS = { 'node--blog': 'Blog', 'node--project': 'Project', 'node--person_profile': 'Profile' }

export default {
  inheritAttrs: false,
  props: {
    entity: { type: Object, default: () => ({ attributes: {} }) },
  },
  computed: {
    image: ({ entity }) => picture(entity),
    kind: ({ entity }) => KINDS[entity.type],
    path: ({ entity }) => ((entity.attributes || {}).path || {}).alias,
  },
  // DruxtEntity reads this before it asks Drupal for the content.
  druxt: { query: NODE_QUERY },
}
</script>
