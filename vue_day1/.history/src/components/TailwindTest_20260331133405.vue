<template>
  <div class="min-h-screen transition-colors duration-300" :class="{ 'dark': isDark }">
    <div class="container mx-auto px-4 py-8">
      <div class="bg-white dark:bg-yellow-800 text-gray-800 dark:text-white p-8 rounded-lg shadow-md mb-8">
        <h1 class="text-2xl font-bold mb-4">主题切换测试</h1>
        <p>这个 div 会根据选择的主题显示不同的背景和文字颜色</p>
      </div>
      <button @click="toggleTheme" class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition-colors">
        {{ isDark ? '切换到明亮主题 🔆' : '切换到深色主题 🌙' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const isDark = ref(false);

// 初始化主题
const initTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    isDark.value = true;
    document.documentElement.classList.add('dark');
  } else {
    isDark.value = false;
    document.documentElement.classList.remove('dark');
  }
};

// 切换主题
const toggleTheme = () => {
  isDark.value = !isDark.value;
  
  if (isDark.value) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
};

// 组件挂载时初始化主题
onMounted(() => {
  initTheme();
});
</script>

<style scoped>
/* 组件样式 */
</style>