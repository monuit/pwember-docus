// https://github.com/nuxt-themes/docus/blob/main/nuxt.schema.ts
export default defineAppConfig({
  docus: {
    title: 'Perfect World Ember',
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
      icon: 'jam:alien',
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
