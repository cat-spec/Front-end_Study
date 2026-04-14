<template>
  
 <div ref="div" class="bg-white bg-gray-900 dark:bg-red-900 dark:text-white">
  这个 div 会跟随系统自动切换明暗主题
</div>

<button @click="toggleTheme" class="bg-red-500 text-white px-4 py-2 rounded-md">
  切换主题🔆🌙
</button>
  
</template>

<script setup lang="ts">
import { ref } from 'vue';
const div=ref<HTMLDivElement>(null);
// Tailwind CSS 测试组件
const toggleTheme = () => {
  console.log(div.value.classList);
  // 切换 dark 类
  if (div.value?.classList.contains('dark')) {
    div.value?.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    div.value?.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }
  const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  document.documentElement.classList.add('dark');
}
}
</script>

<style scoped lang="css">

/* 组件样式 */
</style>