import { defineConfig } from 'vitepress'
import { groups } from './guides.mjs'

const origin = 'https://docs.eachroot.org'
function locale(zh) {
  const root = zh ? '/zh/' : '/'
  const label = zh ? '简体中文' : 'English'
  const t = (en, cn) => zh ? cn : en
  const sidebar = groups.map(([en, cn, pages]) => ({
    text: t(en, cn),
    items: pages.map(([slug, title, titleZh]) => ({
      text: t(title, titleZh), link: root + slug
    }))
  }))
  return {
    label, lang: zh ? 'zh-CN' : 'en',
    title: t('EachRoot Docs', '森邻文档'),
    description: t('Guides to publishing and reading personal websites with EachRoot.', '了解如何用森邻发布和托管个人网站，以及如何订阅和阅读文章。'),
    themeConfig: {
      siteTitle: t('Docs', '文档'),
      sidebar,
      nav: [
        { text: t('Guides', '使用指南'), link: root + 'start/first-site', activeMatch: '/(start|kinpage|kinpin|kintalk|kinlink)/' },
        { text: t('Self-hosting', '自建服务'), link: root + 'hosting/choose', activeMatch: '/hosting/' },
        { text: t('Developers', '开发者'), link: root + 'developers/api', activeMatch: '/developers/' },
        { text: t('Help', '帮助'), link: root + 'help/troubleshooting', activeMatch: '/help/' }
      ],
      outline: { label: t('On this page', '本页目录'), level: [2, 3] },
      editLink: { pattern: 'https://github.com/eachroot/docs/edit/main/docs/:path', text: t('Edit this page on GitHub', '在 GitHub 上编辑此页') },
      docFooter: { prev: t('Previous', '上一页'), next: t('Next', '下一页') },
      returnToTopLabel: t('Back to top', '回到顶部'),
      sidebarMenuLabel: t('Browse guides', '浏览文档'),
      darkModeSwitchLabel: t('Appearance', '外观'),
      darkModeSwitchTitle: t('Switch to dark theme', '切换至深色模式'),
      lightModeSwitchTitle: t('Switch to light theme', '切换至浅色模式'),
      langMenuLabel: t('Language', '语言'),
      skipToContentLabel: t('Skip to content', '跳至正文')
    }
  }
}

export default defineConfig({
  locales: { root: locale(false), zh: locale(true) },
  sitemap: { hostname: origin + '/' },
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon', sizes: '16x16 32x32 48x48 64x64' }],
    ['link', { rel: 'icon', href: '/book.svg', type: 'image/svg+xml', sizes: 'any' }],
    ['meta', { name: 'theme-color', content: '#c3efd7' }],
    ['meta', { property: 'og:site_name', content: 'EachRoot Docs' }],
    ['meta', { property: 'og:image', content: origin + '/share.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  transformHead({ pageData: page }) {
    if (page.isNotFound || page.relativePath === '404.md') return [['meta', { name: 'robots', content: 'noindex' }]]
    const path = '/' + page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
    const en = path.replace(/^\/zh\//, '/')
    return [
      ['link', { rel: 'canonical', href: origin + path }],
      ...['en', 'zh-CN', 'x-default'].map(lang => ['link', {
        rel: 'alternate', hreflang: lang, href: origin + (lang === 'zh-CN' ? '/zh' : '') + en
      }]),
      ['meta', { property: 'og:title', content: page.title }],
      ['meta', { property: 'og:description', content: page.description }],
      ['meta', { property: 'og:url', content: origin + path }]
    ]
  },
  themeConfig: {
    logo: { src: '/eachroot.svg', alt: 'EachRoot' },
    externalLinkIcon: false,
    socialLinks: [{ icon: 'github', link: 'https://github.com/eachroot/docs', ariaLabel: 'EachRoot Docs on GitHub' }],
    search: {
      provider: 'local',
      options: {
        locales: { zh: { translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索',
            backButtonTitle: '返回',
            displayDetails: '显示详细内容',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        } } }
      }
    }
  }
})
