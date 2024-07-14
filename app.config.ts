export default defineAppConfig({
  docus: {
    title: 'PW Ember',
    description: 'The best place to start your documentation.',
    image: 'https://user-images.githubusercontent.com/904724/185365452-87b7ca7b-6030-4813-a2db-5e65c785bf88.png',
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
      fluid: true,
      credits: {
        href: 'https://nuxtjs.org',
        icon: 'nuxt',
        text: 'Powered by PW Ember',
      },
      textLinks: [
        { href: '/about', text: 'About', target: '_self' },
        { href: '/contact', text: 'Contact', target: '_self' },
      ],
      iconLinks: [
        { href: 'https://discord.com', icon: 'bxl:discord-alt', label: 'Discord' },
        { href: 'https://youtube.com', icon: 'bxl:youtube', label: 'YouTube' },
      ],
    }
  }
})
