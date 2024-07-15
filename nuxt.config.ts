export default defineNuxtConfig({
  // https://github.com/nuxt-themes/docus
  extends: ['@nuxt-themes/docus'],
  devtools: { enabled: true },

  head: {
    title: 'Perfect World Ember',
    meta: [
      { hid: 'description', name: 'description', content: 'Start your journey now at Perfect World Ember.' },
      { hid: 'og:title', property: 'og:title', content: 'Perfect World Ember' },
      { hid: 'og:description', property: 'og:description', content: 'Start your journey now at Perfect World Ember.' },
      { hid: 'og:url', property: 'og:url', content: 'https://pwember.com' },
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ]
  },

  modules: [
    // Remove it if you don't use Plausible analytics
    // https://github.com/nuxt-modules/plausible
    '@nuxtjs/plausible'
  ]
})
