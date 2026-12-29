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
        <!-- Each is the field's `processed` value: Drupal has passed it
             through the field's text format. -->
        <div class="flex max-w-3xl flex-col gap-6">
          <div v-if="introduction" class="rich-text text-xl font-medium text-secondary" v-html="introduction" />
          <HavenRichText v-if="body" :html="body" class="text-lg" />
        </div>
        <aside v-if="aside" class="flex flex-col gap-6">
          <div v-if="callout" class="card bg-accent text-accent-content">
            <div class="card-body">
              <h2 class="card-title">{{ attributes.field_callout_heading }}</h2>
              <div class="rich-text" v-html="callout" />
            </div>
          </div>
          <div v-if="sidebar" class="card bg-base-200">
            <div class="card-body rich-text" v-html="sidebar" />
          </div>
        </aside>
      </div>
    </div>
  </article>
</template>

<script>
import { DruxtEntityMixin } from 'druxt-entity'
import { NODE_QUERY, day, head, picture } from '~/utils/content'

const LABELS = { 'node--blog': 'Blog', 'node--project': 'Project' }
const processed = (field) => (field || {}).processed

export default {
  mixins: [DruxtEntityMixin],
  inheritAttrs: false,
  // On its own page, the content names the page.
  head() {
    return this.page ? head(this.attributes.metatag) : {}
  },
  computed: {
    aside: ({ callout, sidebar }) => !!(callout || sidebar),
    attributes: ({ entity }) => entity.attributes || {},
    body: ({ attributes }) => processed(attributes.field_content),
    callout: ({ attributes }) => processed(attributes.field_callout_content),
    date: ({ attributes }) => day(attributes.created),
    image: ({ entity }) => picture(entity),
    introduction: ({ attributes }) => processed(attributes.field_introduction),
    // A profile carries its own badge. A post or a project is named by type.
    label: ({ attributes, entity }) => attributes.field_badge || LABELS[entity.type],
    lead: ({ attributes }) => attributes.field_role || attributes.field_description,
    // Whether the page is this content's own: the route Druxt Router resolved
    // names it.
    page: ({ $store, entity }) =>
      !!entity.id && ((($store.state.druxtRouter || {}).route || {}).props || {}).uuid === entity.id,
    sidebar: ({ attributes }) => processed(attributes.field_sidebar),
  },
  druxt: { query: NODE_QUERY },
}
</script>
