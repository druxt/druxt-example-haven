<!-- A code component, "Druxt card". JSON:API sends a code component's
     inputs and not its code, so the site draws it, as daisyUI's `card`. -->
<template>
  <article class="page-width my-8">
    <div class="card border border-base-300 bg-base-100 shadow-sm">
      <div class="card-body">
        <h2 class="card-title text-2xl">{{ title }}</h2>
        <p>{{ body }}</p>
        <slot name="content" />
      </div>
    </div>
  </article>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    body: { type: String, default: '' },
    title: { type: String, default: '' },
  },
}
</script>
