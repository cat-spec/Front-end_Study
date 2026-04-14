<template>
  <div class="min-h-screen p-8 transition-colors duration-300">
    <!-- 上方演示 div，使用明暗模式类 -->
    <div
      class="
        mx-auto max-w-md rounded-xl p-6 text-center shadow-lg
        bg-white text-gray-800
        dark:bg-gray-800 dark:text-white
      "
    >
      <h2 class="text-2xl font-bold">暗黑模式演示</h2>
      <p class="mt-2">当前模式：{{ isDark ? '🌙 暗黑' : '☀️ 明亮' }}</p>
      <p class="mt-1 text-sm opacity-75">
        背景和文字颜色会随主题变化
      </p>
    </div>

    <!-- 切换按钮 -->
    <div class="mt-8 text-center">
      <button
        @click="toggleTheme"
        class="
          rounded-lg px-6 py-2 font-medium transition-colors
          bg-gray-200 text-gray-800
          dark:bg-gray-700 dark:text-white
          hover:bg-gray-300 dark:hover:bg-gray-600
        "
      >
        {{ isDark ? '切换到明亮模式 ☀️' : '切换到暗黑模式 🌙' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 响应式状态：当前是否为暗黑模式
const isDark = ref(false)

// 切换主题函数
const toggleTheme = () => {
  const htmlElement = document.documentElement
  if (isDark.value) {
    // 当前是暗黑，切换到明亮
    htmlElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
    isDark.value = false
  } else {
    // 当前是明亮，切换到暗黑
    htmlElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
    isDark.value = true
  }
}

// 初始化：读取 localStorage 或系统偏好
const initTheme = () => {
  const savedTheme = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  
  const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark)
  if (shouldBeDark) {
    document.documentElement.classList.add('dark')
    isDark.value = true
  } else {
    document.documentElement.classList.remove('dark')
    isDark.value = false
  }
}

// 组件挂载时初始化主题
onMounted(() => {
  initTheme()
})
</script>