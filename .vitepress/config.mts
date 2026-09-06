import { defineConfig } from 'vitepress'
import { config_en } from './config/config_en.mjs'
import { config_zh } from './config/config_zh.mjs'

export default defineConfig({
  markdown: {
    math: true
  },
  locales: {
    en: {
      label: 'english',
      lang: 'en-US',
      link: '/en/',
      ...config_en
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      ...config_zh
    }    
  },
  head: [
    ['link', {rel: 'icon', href: '/image/home.ico' }]
  ]
})
