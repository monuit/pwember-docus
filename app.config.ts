// https://github.com/nuxt-themes/docus/blob/main/nuxt.schema.ts
export default defineAppConfig({
  docus: {
    title: 'PW Ember',
    // Removed description
    // Removed image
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
      logo: true,
      showLinkIcon: true,
      exclude: [],
      fluid: true
    },
    footer: {
      // Removed Powered by Docus
      copyright: {
        text: '© 2024 Perfect World Ember',
        href: 'https://pwember.com'  // Add your actual homepage URL here
      }
    },
    icon: {
      image: 'jam:alien'  // Added jam:alien as the image
    }
  }
})
