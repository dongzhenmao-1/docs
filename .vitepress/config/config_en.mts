const math_sidebar = [
  {
    text: 'sequences and inequalities',
    items: [
      { 
        text: 'inequalities', 
        items: [
          { text: 'basic inequalities', link: '/en/math/sequences_and_inequalities/inequalities/basic_inequalities' },
        ]
      },
    ]
  },
  {
    text: 'trigonometry',
    items: [
      { text: 'index', link: '/en/trigonometry/index' },
    ]
  },
  {
    text: 'functions and derivatives',
    items: [
      { text: 'index', link: '/en/functions_and_derivatives/index' },
    ]
  },
  {
    text: 'solid geometry',
    items: [
      { text: 'index', link: '/en/solid_geometry/index' },
    ]
  },
  {
    text: 'analytic geometry',
    items: [
      { text: 'index', link: '/en/analytic_geometry/index' },
    ]
  },
  {
    text: 'probability and statistics',
    items: [
      { text: 'index', link: '/en/probability_and_statistics/index' },
    ]
  }
]

const physics_sidebar = [
  {
    text: 'mechanics',
    items: [
      { text: 'mechanics', link: '/en/phytics/index' },
    ]
  },        
  {
    text: 'electromagnetism',
    items: [
      { text: 'electromagnetism', link: '/en/phytics/index' },
    ]
  },        
  {
    text: 'thermal physics',
    items: [
      { text: 'electromagnetism', link: '/en/phytics/index' },
    ]
  },        
  {
    text: 'Optics',
    items: [
      { text: 'electromagnetism', link: '/en/phytics/index' },
    ]
  },        
  {
    text: 'atomic physics',
    items: [
      { text: 'electromagnetism', link: '/en/phytics/index' },
    ]
  }
]

export const config_en = {
  title: "dzm's little nest",
  description: "miao",
  themeConfig: {
    nav: [
      { text: 'home', link: '/en/' },
      { text: 'math', link: '/en/math/index' },
      { text: 'physics', link: '/en/physics/index' },
    ],

    sidebar: {
      '/en/math/' : math_sidebar,
      '/en/phytics/' : physics_sidebar,
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
}
