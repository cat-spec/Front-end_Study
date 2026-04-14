<template>
  <div>
    <h2>axios请求数据</h2>
    <ul>
      <li v-for="item in posts" :key="item.id">{{ item.title }}</li>
    </ul>
    <button @click="updatePost">修改信息</button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

// 定义响应式数据
const posts = ref<any[]>([])

onMounted(async () => {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts")
    posts.value = response.data
    console.log('请求成功:', posts.value)
  } catch (error) {
    console.error('请求失败:', error)
  }
})
function updatePost() {
    posts.value[0].title="修改后的标题"
  
}
</script>
<style scoped lang="less">
</style>