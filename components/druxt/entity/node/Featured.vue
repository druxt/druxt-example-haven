<!-- A project in the `featured` view mode, as daisyUI's `card` on its side:
     the row of the "Featured project" view. -->
<template>
  <article class="card overflow-hidden bg-primary text-primary-content shadow-xl lg:card-side">
    <figure v-if="image.src" class="lg:w-1/2">
      <HavenMedia :media="image" class="h-full w-full object-cover" />
    </figure>
    <div class="card-body lg:w-1/2 lg:p-12">
      <p class="flex-none"><span class="badge badge-accent">Featured project</span></p>
      <h2 class="card-title text-3xl">{{ entity.attributes.title }}</h2>
      <div v-if="fields.field_introduction" class="text-lg"><slot name="field_introduction" /></div>
      <div v-if="path" class="card-actions mt-4">
        <NuxtLink :to="path" class="btn btn-accent">Read about the project</NuxtLink>
      </div>
    </div>
  </article>
</template>

<script>
import { DruxtEntityMixin } from 'druxt-entity'
import { NODE_QUERY, picture } from '~/utils/content'

export default {
  mixins: [DruxtEntityMixin],
  inheritAttrs: false,
  computed: {
    image: ({ entity }) => picture(entity),
    path: ({ entity }) => ((entity.attributes || {}).path || {}).alias,
  },
  druxt: { query: NODE_QUERY },
}
</script>
