<!-- Haven's button, `sdc.haven_theme.button`, as daisyUI's `btn`. The style
     an editor picked is one of daisyUI's colours, and "Outline only" is
     `btn-outline`. -->
<template>
  <component :is="tag" v-bind="link" class="btn" :class="[look, scale, mobileWidth ? 'max-sm:btn-block' : '']">
    <HavenIcon v-if="icon && iconFirst" :name="icon" class="h-5 w-5" />
    {{ label }}
    <HavenIcon v-if="icon && !iconFirst" :name="icon" class="h-5 w-5" />
  </component>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { internal, linkable } from '~/utils/haven'

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  // daisyUI has no light button, so this is its plain one on the page's
  // lightest ground.
  light: 'border-base-300 bg-base-100 text-base-content hover:bg-base-200',
}
const SIZES = { small: 'btn-sm', medium: '', large: 'btn-lg' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    disabled: { type: Boolean, default: false },
    href: { type: String, default: '' },
    icon: { type: String, default: '' },
    iconFirst: { type: Boolean, default: false },
    label: { type: String, default: '' },
    mobileWidth: { type: Boolean, default: false },
    outlined: { type: Boolean, default: false },
    size: { type: String, default: 'medium' },
    variant: { type: String, default: 'primary' },
  },
  computed: {
    look: ({ outlined, variant }) => [VARIANTS[variant] || VARIANTS.primary, outlined ? 'btn-outline' : ''],
    scale: ({ size }) => SIZES[size],
    // A button with an address is a link. One with none is a button that does
    // nothing yet, as in Drupal.
    tag: ({ disabled, href }) => (!linkable(href) || disabled ? 'button' : internal(href) ? 'NuxtLink' : 'a'),
    link: ({ disabled, href, tag }) =>
      tag === 'NuxtLink' ? { to: href } : tag === 'a' ? { href } : { type: 'button', disabled },
  },
}
</script>
