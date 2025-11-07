const siteConfig = {
  title: 'AVI Docs',
  description: 'Technical and Functional Documentation',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Handy-main', items: [
        { text: 'Technical', link: '/handy-main/technical' },
        { text: 'Functional', link: '/handy-main/functional' },
      ]},
      { text: 'ito-dev', items: [
        { text: 'Technical', link: '/ito-dev/technical' },
        { text: 'Functional', link: '/ito-dev/functional' },
      ]},
      { text: 'AI App', items: [
        { text: 'Technical', link: '/ai-app/technical' },
        { text: 'Functional', link: '/ai-app/functional' },
      ]},
      { text: 'AVI', items: [
        { text: 'Overview', link: '/avi/functional' },
        { text: 'User Manual', link: '/avi/user-manual' },
        { text: 'Developer Guide', link: '/avi/developer' },
        { text: 'Technical', link: '/avi/technical' },
        { text: 'Architecture', link: '/avi/architecture' },
        { text: 'API', link: '/avi/api' },
      ]},
      { text: 'Shared', items: [
        { text: 'Testing & QA', link: '/testing' },
        { text: 'Troubleshooting', link: '/troubleshooting' },
        { text: 'Versions', link: '/versions' },
      ]},
    ],
    sidebar: {
      '/avi/': [
        {
          text: 'AVI',
          items: [
            { text: 'Overview', link: '/avi/functional' },
            { text: 'User Manual', link: '/avi/user-manual' },
            { text: 'Developer Guide', link: '/avi/developer' },
            { text: 'Technical', link: '/avi/technical' },
            { text: 'Architecture', link: '/avi/architecture' },
            { text: 'API', link: '/avi/api' },
          ]
        }
      ]
    },
    search: {
      provider: 'local'
    }
  },
} as const

export default siteConfig