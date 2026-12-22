<script setup>
import { useData } from 'vitepress'
import { computed } from 'vue'
import { groups } from '../guides.mjs'

const { lang } = useData()
const zh = computed(() => lang.value === 'zh-CN')
const t = (en, cn) => zh.value ? cn : en
const url = slug => t('/', '/zh/') + slug + '.html'
const products = [
  ['kinpage', 'KinPage', '邻页', 'kinpage/install', 'Write, publish and follow sites on Windows.', '用 Windows 电脑写作、发布个人网站，也能订阅和阅读其他站点的文章。'],
  ['kinpin', 'KinPin', '邻存', 'kinpin/connect', 'Keep your site online when your computer is off.', '托管整站，关机后读者仍能访问。'],
  ['kintalk', 'KinTalk', '邻语', 'kintalk/embed', 'Add comments and replies to a static website.', '给静态网站添加评论和回复。'],
  ['kinlink', 'KinLink', '邻通', 'kinlink/pair', 'Send a post from Android to your desktop.', '手机写稿，交给已配对的电脑发布。']
]
const quick = [
  ['kinpage/backup','Back up a site and its drafts','备份站点与私有草稿'],
  ['kinpin/verify','Verify a published version','核验已发布的版本'],
  ['kintalk/kinpage','Enable comments in KinPage','在邻页中启用评论'],
  ['kinlink/send','Recover a publishing receipt','找回手机交稿回执'],
  ['developers/endpoints','Find the right service address','查找服务地址'],
  ['help/releases','Compare release channels','查看商店版与独立版的区别']
]
</script>

<template>
  <main class="hub">
    <section class="intro">
      <div class="welcome">
        <h1>{{ t('EachRoot Docs', '森邻文档') }}</h1>
        <p>{{ t('Build your personal site, keep it online and connect with readers on your own terms.', '从发布第一篇文章开始，搭建自己的站点，让读者随时访问、留言和回复。') }}</p>
        <div class="jump">
          <a class="primary" :href="url('start/first-site')">{{ t('Publish your first post', '发布第一篇文章') }} <span aria-hidden="true">→</span></a>
          <a class="more" :href="url('start/overview')">{{ t('How EachRoot works', '认识森邻') }}</a>
        </div>
      </div>
      <img class="garden" alt="" src="/garden.svg" width="540" height="308" fetchpriority="high">
    </section>
    <section class="browse">
      <h2>{{ t('Product guides', '产品指南') }}</h2>
      <div class="products">
        <a v-for="[icon,name,cn,slug,en,desc] in products" :key="name" :href="url(slug)">
          <img width="46" height="46" alt="" :src="'/' + icon + '.svg'">
          <h3>{{ name }}<small v-if="zh"> {{ cn }}</small></h3>
          <p>{{ t(en, desc) }}</p>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
    <section class="browse">
      <h2>{{ t('Common tasks', '常用操作') }}</h2>
      <div class="tasks">
        <a v-for="[slug,en,cn] in quick" :key="slug" :href="url(slug)">{{ t(en,cn) }} <span aria-hidden="true">→</span></a>
      </div>
    </section>
    <section class="browse directory" id="guides">
      <h2>{{ t('All guides', '全部文档') }}</h2>
      <div class="directory-grid">
        <section v-for="[en,cn,items] in groups" :key="en">
          <h3>{{ t(en,cn) }}</h3>
          <a v-for="[slug,title,titleZh] in items" :key="slug" :href="url(slug)">{{ t(title,titleZh) }}</a>
        </section>
      </div>
    </section>
    <footer>
      <a :href="t('https://eachroot.org/', 'https://eachroot.org/zh/')"><img class="root-logo" src="/eachroot.svg" width="116" height="25" alt="EachRoot"></a>
      <a :href="t('/zh/', '/')">{{ t('简体中文', 'English') }}</a>
      <a :href="t('https://status.eachroot.org/', 'https://status.eachroot.org/zh/')">{{ t('Service status', '服务状态') }}</a>
      <a href="https://github.com/eachroot/docs/issues">{{ t('Report a docs issue', '反馈文档问题') }}</a>
    </footer>
  </main>
</template>
