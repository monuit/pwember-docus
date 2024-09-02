// https://github.com/nuxt-themes/docus/blob/main/nuxt.schema.ts
export default defineAppConfig({
  docus: {
    title: 'Perfect World Ember',
    titleTemplate: 'PW Ember 1.7.2',
    description: 'Perfect World private server. Level 105 cap with x3 Rates. Endless customization options and quality of life features. Join our community.',
    image: '/favicon.ico', // Correctly reference the image in the public folder
    socials: {
      discord: {
        label: 'Discord',
        icon: 'bxl:discord-alt',
        href: 'https://discord.gg/r68GNnnZKx'
      },
      youtube: {
        label: 'YouTube',
        icon: 'bxl:youtube',
        href: 'https://www.youtube.com/@pwember'
      }
    },
    aside: {
      level: 0,
      collapsed: false,
      exclude: []
    },
    main: {
      padded: true,
      fluid: true
    },
    header: {
      logo: false,
      title: '',
      showLinkIcon: true,
      exclude: [],
      fluid: true
    },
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
      fluid: true
    }
  }
})
