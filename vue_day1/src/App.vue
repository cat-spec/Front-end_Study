<template>
  <!-- Element Plus 标签页组件 -->
  <el-tabs tab-position="left" style="" class="demo-tabs">
    <!-- Tailwind学习标签页 -->
    <el-tab-pane label="Tailwind学习">
      <TailwindTest></TailwindTest> <!-- 引入Tailwind测试组件 -->
    </el-tab-pane>
    <!-- Node学习标签页 -->
    <el-tab-pane label="node学习">
      <NodeStudy></NodeStudy> <!-- 引入Node学习组件 -->
    </el-tab-pane>
    <!-- 图片上传标签页 -->
    <el-tab-pane label="图片上传">
      <ImageUpload></ImageUpload> <!-- 引入图片上传组件 -->
    </el-tab-pane>
    <!-- 占位标签页 -->
    <el-tab-pane label="Role">Role</el-tab-pane>
    <!-- 占位标签页 -->
    <el-tab-pane label="Task">Task</el-tab-pane>
  </el-tabs>
</template>

<script setup lang="ts">
// 导入组件
import NodeStudy from './components/NodeStudy.vue'; // Node学习组件
import TailwindTest from './components/TailwindTest.vue'; // Tailwind测试组件
import ImageUpload from './components/ImageUpload.vue'; // 图片上传组件

// 导入类型
import type { TabsInstance } from 'element-plus'; // Element Plus 标签页实例类型
</script>

<style scoped>
/* 组件样式 */
</style>
