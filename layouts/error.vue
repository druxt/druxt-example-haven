<!-- The page for a path that Drupal does not know, or that failed, as
     daisyUI's `hero`. -->
<template>
  <div class="hero min-h-[60vh]">
    <div class="hero-content flex-col gap-6 text-center">
      <h1 class="text-4xl font-bold tracking-tight text-primary lg:text-5xl">
        {{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
      </h1>
      <p class="text-lg text-base-content/70">
        {{ error.statusCode === 404 ? 'There is no page at this address.' : error.message }}
      </p>
      <NuxtLink to="/" class="btn btn-primary">Go to the front page</NuxtLink>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    error: { type: Object, default: () => ({}) },
  },
}
</script>
