<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { computed } from 'vue'
import { groups } from '../guides.mjs'
import Home from './Home.vue'

const { lang, page } = useData()
const zh = computed(() => lang.value === 'zh-CN')
const section = computed(() => groups.find(group =>
  group[2].some(([slug]) => page.value.relativePath === (zh.value ? 'zh/' : '') + slug + '.md')
)?.[zh.value ? 1 : 0])
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-hero-before><Home /></template>
    <template #doc-before><div v-if="section" class="guide-section">{{ section }}</div></template>
    <template #sidebar-nav-after>
      <a class="back-site" :href="zh ? 'https://eachroot.org/zh/' : 'https://eachroot.org/'">
        {{ zh ? '森邻官网' : 'EachRoot website' }}
      </a>
      <a class="back-site" :href="zh ? 'https://status.eachroot.org/zh/' : 'https://status.eachroot.org/'">
        {{ zh ? '服务状态' : 'Service status' }}
      </a>
    </template>
    <template #not-found>
      <main class="missing">
        <img src="/book.svg" width="48" height="48" alt="">
        <h1>404</h1>
        <p>Page not found · 找不到这个页面</p>
        <p><a href="/">Browse the guides</a> · <a href="/zh/">浏览中文文档</a></p>
      </main>
    </template>
  </DefaultTheme.Layout>
</template>
