<!-- A piece of Drupal's content in its `default` view mode: a blog post, a
     project, a person's profile or a basic page. Druxt Router resolves a path
     to the node, and DruxtEntity draws it through this wrapper as the whole
     page. Anywhere else it is a card: a view mode Drupal does not have, such
     as a blog post's `teaser`, falls back to `default`. -->
<template>
  <DruxtEntityNode v-if="!page" :entity="entity" />
  <article v-else>
    <header class="bg-base-200">
      <div class="page-width flex flex-col items-start gap-4 py-12 lg:py-16">
        <span v-if="label" class="badge badge-secondary badge-lg">{{ label }}</span>
        <h1 class="text-balance text-4xl font-bold tracking-tight text-primary lg:text-5xl">
          {{ attributes.title }}
        </h1>
        <p v-if="lead" class="max-w-3xl text-lg text-base-content/80">{{ lead }}</p>
        <p v-if="attributes.field_blog__byline" class="text-sm text-base-content/70">
          By {{ attributes.field_blog__byline }}, {{ date }}
        </p>
      </div>
    </header>
    <div class="page-width flex flex-col gap-10 py-10">
      <DruxtExampleNote
        :match="`/jsonapi/${entity.type.replace('--', '/')}/${entity.id}`"
        file="components/druxt/entity/node/Default.vue"
        body="Druxt Router asked Drupal what is at this address, and Drupal named this piece of content. Druxt Entity then asked for its fields, and drew them with this file, which it finds by the entity's type and view mode."
      />
      <HavenMedia v-if="image.src" :media="image" class="aspect-video w-full rounded-box object-cover shadow-xl" />
      <div class="grid gap-10" :class="aside ? 'lg:grid-cols-[2fr_1fr]' : ''">
        <!-- Druxt Entity gives a slot for each field that Drupal's display
             shows, and components/druxt/field/TextDefault.vue draws these. -->
        <div class="flex max-w-3xl flex-col gap-6">
          <div v-if="fields.field_introduction" class="text-xl font-medium text-secondary">
            <slot name="field_introduction" />
          </div>
          <div v-if="fields.field_content" class="text-lg">
            <slot name="field_content" />
          </div>
        </div>
        <aside v-if="aside" class="flex flex-col gap-6">
          <div v-if="fields.field_callout_content" class="card bg-accent text-accent-content">
            <div class="card-body">
              <h2 class="card-title">{{ attributes.field_callout_heading }}</h2>
              <slot name="field_callout_content" />
            </div>
          </div>
          <div v-if="fields.field_sidebar" class="card bg-base-200">
            <div class="card-body">
              <slot name="field_sidebar" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  </article>
</template>

<script>
import { getHead } from '@druxt-contrib/canvas'
import { DruxtEntityMixin } from 'druxt-entity'
import { NODE_QUERY, day, picture } from '~/utils/content'

const LABELS = { 'node--blog': 'Blog', 'node--project': 'Project' }

export default {
  mixins: [DruxtEntityMixin],
  inheritAttrs: false,
  // On its own page, the content names the page, from the `metatag` field that
  // Drupal's Metatag module adds. Druxt Router sets the canonical link.
  head() {
    if (!this.page) return {}
    const { meta, title } = getHead(this.attributes.metatag)
    return { meta, title }
  },
  computed: {
    aside: ({ fields }) => !!(fields.field_callout_content || fields.field_sidebar),
    attributes: ({ entity }) => entity.attributes || {},
    date: ({ attributes }) => day(attributes.created),
    image: ({ entity }) => picture(entity),
    // A profile carries its own badge. A post or a project is named by type.
    label: ({ attributes, entity }) => attributes.field_badge || LABELS[entity.type],
    lead: ({ attributes }) => attributes.field_role || attributes.field_description,
    // Whether the page is this content's own: the route Druxt Router resolved
    // names it.
    page: ({ $store, entity }) =>
      !!entity.id && ((($store.state.druxtRouter || {}).route || {}).props || {}).uuid === entity.id,
  },
  druxt: { query: NODE_QUERY },
}
</script>
