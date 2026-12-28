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
    <a href="#content" class="btn btn-accent sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-[calc(var(--druxt-example-bar-height,0px)_+_1rem)] focus:z-20"
      >Skip to content</a
    >
    <!-- What every Druxt example has over its site. `druxtExample` in
         nuxt.config.js has its settings. -->
    <DruxtExampleBar />
    <header
      class="sticky top-[var(--druxt-example-bar-height,0px)] z-10 border-b border-base-300 bg-base-100/95 backdrop-blur"
    >
      <div class="navbar page-width min-h-0 flex-wrap py-1">
        <div class="flex-1">
          <NuxtLink to="/" class="btn btn-ghost btn-sm px-2 text-xl font-bold text-primary">Haven</NuxtLink>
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
