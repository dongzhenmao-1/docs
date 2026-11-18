const math_sidebar = [
  {
    text: '数列与不等式',
    items: [
      { 
        text: '不等式', 
        items: [
          { text: '基本不等式', link: '/zh/math/sequences_and_inequalities/inequalities/basic_inequalities' },
          { text: '柯西不等式', link: '/zh/math/sequences_and_inequalities/inequalities/cauchy_inequality' },
        ],
        link: '/zh/math/sequences_and_inequalities/inequalities/index'
      },
    ],
    link: '/zh/math/sequences_and_inequalities/index'
  },
  {
    text: '三角',
    items: [
      { 
        text: '综合', 
        link: '/zh/math/trigonometry/comprehensive' 
      },
    ],
    link: 'zh/math/trigonometry/index'
  },
  {
    text: '函数与导数',
    items: [
      { text: 'index', link: '/zh/functions_and_derivatives/index' },
    ]
  },
  {
    text: '立体几何',
    items: [
      { 
        text: '模型', 
        items: [
          { text: '模型', link: '/zh/math/solid_geometry/models/models' },
        ],
        link: '/zh/math/solid_geometry/models/index' 
      },
      { text: 'all', link: '/zh/math/solid_geometry/all' }
    ]
  },
  {
    text: '解析几何',
    items: [
      { 
        text: '课本', 
        items: [
          { text: "直线", link : '/zh/math/analytic_geometry/lines' },
          { text: "圆", link : '/zh/math/analytic_geometry/circles' }
        ],
        link: '/zh/math/analytic_geometry/index' 
      },
    ]
  },
  {
    text: '概率与统计',
    items: [
      { text: 'index', link: '/zh/probability_and_statistics/index' },
    ]
  },
  {
    text: 'blog',
    items: [
      { text: "1", link : '/zh/math/blog/1' },
      { text: "数列1.md", link : '/zh/math/blog/数列1.md' },
    ],
    link: '/zh/math/blog/index' 
  }
]

const physics_sidebar = [
  {
    text: '力学',
    items: [
      { text: '力学', link: '/zh/physics/mechanics/index' },
    ]
  },        
  {
    text: 'blog',
    items: [
      { text: '平行板电容器', link: '/zh/physics/blog/1' },
    ],
    link: '/zh/physics/blog/index'
  }, 
  {
    text: 'electromagnetism',
    items: [
      { text: 'electromagnetism', link: '/zh/physics/index' },
    ]
  },        
  {
    text: 'thermal physics',
    items: [
      { text: 'electromagnetism', link: '/zh/physics/index' },
    ]
  },        
  {
    text: 'optics',
    items: [
      { text: 'electromagnetism', link: '/zh/physics/index' },
    ]
  },        
  {
    text: 'atomic physics',
    items: [
      { text: 'electromagnetism', link: '/zh/physics/index' },
    ]
  },
]

const oi_sidebar = [
  {
    text: 'blog',
    items: [
      { text: '子集反演', link: '/zh/oi/blog/subset_inversion' },
    ],
    link: '/zh/oi/blog/index'
  },        
]

const chemical_sidebar = [
  {
    text: '化学反应原理',
    items: [
      { 
        text: '沉淀溶解平衡', 
        link: '/zh/chemical/reaction_principle/precipitate_dissolution' 
      },
    ],
    // 如果没有对应的 index.md，可以先注释或删掉下面这行 link
    link: '/zh/chemical/reaction_principle/index'
  },
  // 以下是预留的其他常见模块结构，按需取消注释或修改即可：
  /*
  {
    text: '物质结构与性质',
    items: [
      { text: 'index', link: '/zh/chemical/structure/index' },
    ]
  },
  {
    text: '有机化学',
    items: [
      { text: 'index', link: '/zh/chemical/organic/index' },
    ]
  },
  {
    text: '元素及其化合物',
    items: [
      { text: 'index', link: '/zh/chemical/elements/index' },
    ]
  },
  {
    text: 'blog',
    items: [
      { text: '1', link: '/zh/chemical/blog/1' },
    ],
    link: '/zh/chemical/blog/index'
  },
  */
]

export const config_zh = {
  title: "dzm 的小窝",
  description: "miao",
  themeConfig: {
    nav: [
      { text: '主页', link: '/zh/' },
      { text: '数学', link: '/zh/math/index' },
      { text: '物理', link: '/zh/physics/index' },
      { text: '化学', link: '/zh/chemical/index' },
      { text: '信息', link: '/zh/oi/index' },
    ],

    sidebar: {
      '/zh/math/' : math_sidebar,
      '/zh/physics/' : physics_sidebar,
      '/zh/chemical/' : chemical_sidebar,
      '/zh/oi/' : oi_sidebar,
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  },
}