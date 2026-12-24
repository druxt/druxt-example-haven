<!-- The frame around every page: the header with Drupal's main menu, the
     page, and the footer with Drupal's other menus. In Drupal this frame is
     Haven's Canvas page variant, which @druxt-contrib/canvas does not render,
     so it is drawn here, with daisyUI's `navbar` and `footer`. -->
<template>
  <!-- data-theme names the daisyUI theme, one of those in tailwind.config.js. -->
  <div
    data-theme="haven"
    class="flex min-h-screen flex-col bg-base-100 font-sans text-base-content antialiased"
  >
    <a href="#content" class="btn btn-accent sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20"
      >Skip to content</a
    >
    <header class="sticky top-0 z-10 border-b border-base-300 bg-base-100/95 backdrop-blur">
      <div class="navbar page-width flex-wrap gap-y-2">
        <div class="flex-1">
          <NuxtLink to="/" class="btn btn-ghost px-2 text-2xl font-bold text-primary">Haven</NuxtLink>
        </div>
        <!-- DruxtMenu writes the links, and components/druxt/menu/Default.vue
             the list around them. -->
        <nav aria-label="Main" class="flex-none font-medium">
          <DruxtMenu name="main" />
        </nav>
      </div>
    </header>

    <main id="content" class="flex-1">
      <Nuxt />
    </main>

    <footer class="footer footer-center mt-12 gap-6 bg-neutral p-10 text-neutral-content">
      <div>
        <p><strong>Haven</strong>, a Drupal CMS site rendered by Druxt.</p>
      </div>
      <nav aria-label="Secondary">
        <DruxtMenu name="secondary" />
      </nav>
      <nav aria-label="Social">
        <DruxtMenu name="social" />
      </nav>
      <nav aria-label="Footer" class="text-sm">
        <DruxtMenu name="footer" />
      </nav>
    </footer>
  </div>
</template>
