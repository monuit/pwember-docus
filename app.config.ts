// https://github.com/nuxt-themes/docus/blob/main/nuxt.schema.ts
export default defineNuxtSchema({
  appConfig: {
    /**
     * Docus theme configuration.
     *
     * @studioIcon material-symbols:docs
     */
    docus: {
      /**
       * Website title, used as header default title and meta title.
       *
       * @studioIcon material-symbols:title
       */
      title: 'Perfect World Ember',
      /**
       * The website title template, to overwrite the default one.
       */
      titleTemplate: '%s · Perfect World Ember',
      /**
       * Website description, used for meta description.
       *
       * @studioIcon material-symbols:description
       */
      description: 'Start your journey now at Perfect World Ember.',
      /**
       * Cover image.
       *
       * @example '/cover.jpg'
       *
       * @studioIcon dashicons:cover-image
       * @studioInput file
       */
      image: '/public/favicon.ico',

      /**
       * Social links
       *
       * Will be used in AppSocialIcons component.
       *
       * @studioIcon material-symbols:share-outline
       */
      socials: {
        discord: {
          label: 'Discord',
          icon: 'bxl:discord-alt',
          href: 'https://discord.com'
        },
        youtube: {
          label: 'YouTube',
          icon: 'bxl:youtube',
          href: 'https://youtube.com'
        }
      },

      /**
       * Theme layout configuration.
       *
       * @type {'default'|'page'}
       * @studioIcon tabler:arrow-autofit-width
       */
      layout: 'default',

      /**
       * Aside navigation configuration.
       *
       * @studioIcon fluent:document-page-24-regular
       */
      aside: {
        level: 0,
        collapsed: false,
        exclude: []
      },

      /**
       * Header configuration.
       *
       * @studioIcon fluent:document-header-24-regular
       */
      header: {
        title: '',
        logo: {
          light: 'jam:alien',
          dark: 'jam:alien'
        },
        showLinkIcon: true,
        exclude: [],
        fluid: true
      },

      /**
       * Main content configuration.
       *
       * @studioIcon fluent:document-header-footer-24-filled
       */
      main: {
        fluid: true,
        padded: true
      },

      /**
       * Footer configuration
       *
       * @studioIcon fluent:document-footer-24-regular
       */
      footer: {
        credits: {
          icon: 'jam:alien',
          text: 'Powered by Perfect World Ember',
          href: 'https://pwember.com'
        },
        textLinks: [
          {
            text: '© 2024 Perfect World Ember',
            href: 'https://pwember.com'
          }
        ],
        iconLinks: [
          {
            label: 'Discord',
            href: 'https://discord.com',
            icon: 'bxl:discord-alt'
          },
          {
            label: 'YouTube',
            href: 'https://youtube.com',
            icon: 'bxl:youtube'
          }
        ],
        fluid: true
      },
    }
  }
})
